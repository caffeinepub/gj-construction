import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Principal "mo:core/Principal";


import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";


actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
    company : ?Text;
  };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    category : Text;
    price : Nat;
    imageUrl : Text;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type Order = {
    orderId : Nat;
    items : [CartItem];
    customerName : Text;
    email : Text;
    phone : Text;
    address : Text;
    totalAmount : Nat;
    timestamp : Int;
  };

  type BulkInquiry = {
    id : Nat;
    name : Text;
    company : Text;
    phone : Text;
    email : Text;
    productInterest : Text;
    quantityNeeded : Nat;
    message : Text;
    timestamp : Int;
  };

  type QuoteRequest = {
    id : Nat;
    name : Text;
    company : Text;
    phone : Text;
    email : Text;
    requirements : Text;
    timestamp : Int;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let products = Map.empty<Nat, Product>();
  let carts = Map.empty<Text, [CartItem]>();
  let orders = Map.empty<Nat, Order>();
  let bulkInquiries = Map.empty<Nat, BulkInquiry>();
  let quoteRequests = Map.empty<Nat, QuoteRequest>();

  var nextProductId = 1;
  var nextOrderId = 1;
  var nextInquiryId = 1;
  var nextQuoteRequestId = 1;

  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Helper Functions
  func getProductInternal(id : Nat) : Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  // Admin-only: Initialize catalog with hardcoded products
  public shared ({ caller }) func initializeCatalog() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can initialize catalog");
    };

    if (products.size() > 0) {
      Runtime.trap("Catalog already initialized");
    };

    let initialProducts = [
      {
        name = "Hand Sanitizer";
        description = "Alcohol-based hand sanitizer (500ml)";
        category = "Sanitizers";
        price = 299;
        imageUrl = "placeholder";
      },
      {
        name = "Floor Cleaner";
        description = "Multi-surface floor cleaning solution (1L)";
        category = "Cleaning Solutions";
        price = 499;
        imageUrl = "placeholder";
      },
      {
        name = "Guest Soap";
        description = "Hospitality grade guest soap bars (pack of 10)";
        category = "Hospitality Essentials";
        price = 149;
        imageUrl = "placeholder";
      },
      {
        name = "Disinfectant Spray";
        description = "Chemical disinfectant spray (750ml)";
        category = "Chemicals";
        price = 399;
        imageUrl = "placeholder";
      },
    ];

    for (product in initialProducts.values()) {
      let id = nextProductId;
      let newProduct : Product = {
        id;
        name = product.name;
        description = product.description;
        category = product.category;
        price = product.price;
        imageUrl = product.imageUrl;
      };
      products.add(id, newProduct);
      nextProductId += 1;
    };
  };

  // Product Operations - Public access for browsing
  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProduct(id : Nat) : async ?Product {
    products.get(id);
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(p) { Text.equal(p.category, category) });
  };

  // Cart Operations - Public access (guests can shop)
  public shared ({ caller }) func addToCart(sessionId : Text, productId : Nat, quantity : Nat) : async () {
    if (quantity < 1 or quantity > 100) {
      Runtime.trap("Quantity must be between 1 and 100");
    };

    let product = getProductInternal(productId);
    let currentCart = switch (carts.get(sessionId)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    var itemExists = false;
    let updatedCart = currentCart.map(func(item) {
      if (item.productId == productId) {
        itemExists := true;
        { productId; quantity };
      } else { item };
    });

    let newCart = if (not itemExists) {
      updatedCart.concat([{ productId; quantity }]);
    } else {
      updatedCart;
    };

    carts.add(sessionId, newCart);
  };

  public shared ({ caller }) func removeFromCart(sessionId : Text, productId : Nat) : async () {
    let currentCart = switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("Cart not found") };
      case (?cart) { cart };
    };

    let updatedCart = currentCart.filter(func(item) { item.productId != productId });
    carts.add(sessionId, updatedCart);
  };

  public shared ({ caller }) func clearCart(sessionId : Text) : async () {
    carts.remove(sessionId);
  };

  public query ({ caller }) func getCart(sessionId : Text) : async [CartItem] {
    switch (carts.get(sessionId)) {
      case (null) { [] };
      case (?cart) { cart };
    };
  };

  // Order Placement - Public access (guests can checkout)
  public shared ({ caller }) func placeOrder(
    sessionId : Text,
    customerName : Text,
    email : Text,
    phone : Text,
    address : Text
  ) : async Nat {
    let cart = switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("Cart not found") };
      case (?items) { items };
    };

    if (cart.size() == 0) {
      Runtime.trap("Cart is empty");
    };

    var total = 0;
    for (item in cart.values()) {
      let product = getProductInternal(item.productId);
      total += product.price * item.quantity;
    };

    let orderId = nextOrderId;
    let newOrder : Order = {
      orderId;
      items = cart;
      customerName;
      email;
      phone;
      address;
      totalAmount = total;
      timestamp = Time.now();
    };

    orders.add(orderId, newOrder);
    nextOrderId += 1;

    carts.remove(sessionId);
    orderId;
  };

  // Bulk Inquiry - Public access (lead generation)
  public shared ({ caller }) func submitBulkInquiry(
    name : Text,
    company : Text,
    phone : Text,
    email : Text,
    productInterest : Text,
    quantityNeeded : Nat,
    message : Text
  ) : async Nat {
    let inquiryId = nextInquiryId;
    let newInquiry : BulkInquiry = {
      id = inquiryId;
      name;
      company;
      phone;
      email;
      productInterest;
      quantityNeeded;
      message;
      timestamp = Time.now();
    };

    bulkInquiries.add(inquiryId, newInquiry);
    nextInquiryId += 1;
    inquiryId;
  };

  // Quote Request - Public access (lead generation)
  public shared ({ caller }) func requestQuote(
    name : Text,
    company : Text,
    phone : Text,
    email : Text,
    requirements : Text
  ) : async Nat {
    let requestId = nextQuoteRequestId;
    let newQuote : QuoteRequest = {
      id = requestId;
      name;
      company;
      phone;
      email;
      requirements;
      timestamp = Time.now();
    };

    quoteRequests.add(requestId, newQuote);
    nextQuoteRequestId += 1;
    requestId;
  };

  // Stripe Payment - Public query
  public query ({ caller }) func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  // Admin-only: Configure Stripe
  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  // Public access - anyone can create checkout session
  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  // Public access - check payment status
  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};

