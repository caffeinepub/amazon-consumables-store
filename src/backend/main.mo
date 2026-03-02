import Map "mo:core/Map";
import Set "mo:core/Set";
import Float "mo:core/Float";
import List "mo:core/List";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Text "mo:core/Text";

actor {
  type ProductId = Nat;

  public type Product = {
    id : ProductId;
    title : Text;
    description : Text;
    price : Float;
    category : Text;
    amazonUrl : Text;
    imageUrl : Text;
    featured : Bool;
  };

  public type CartItem = {
    productId : ProductId;
    quantity : Nat;
  };

  public type Cart = {
    items : [CartItem];
  };

  public type UserProfile = {
    name : Text;
  };

  module CartItem {
    public func compare(a : CartItem, b : CartItem) : { #less; #equal; #greater } {
      Nat.compare(a.productId, b.productId);
    };
  };

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let products = Map.empty<ProductId, Product>();
  let carts = Map.empty<Principal, List.List<CartItem>>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextProductId = 1;

  let categories = Map.fromArray<Nat, Text>([
    (0, "Household"),
    (1, "Personal Care"),
    (2, "Food & Grocery"),
    (3, "Office Supplies"),
  ]);

  let amazonUrls = Map.fromArray<Nat, Text>([
    (0, "https://www.amazon.com/dp/B07X1KT6LD"),
    (1, "https://www.amazon.com/dp/B079V6PZ8T"),
    (2, "https://www.amazon.com/dp/B07213KKSF"),
    (3, "https://www.amazon.com/dp/B07X1KT6LD"),
    (4, "https://www.amazon.com/dp/B079V6PZ8T"),
    (5, "https://www.amazon.com/dp/B07213KKSF"),
    (6, "https://www.amazon.com/dp/B079V6PZ8T"),
    (7, "https://www.amazon.com/dp/B07213KKSF"),
    (8, "https://www.amazon.com/dp/B07X1KT6LD"),
    (9, "https://www.amazon.com/dp/B07X1KT6LD"),
    (10, "https://www.amazon.com/dp/B079V6PZ8T"),
    (11, "https://www.amazon.com/dp/B07213KKSF"),
  ]);

  let imageUrls = Map.fromArray<Nat, Text>([
    (0, "https://example.com/images/household.png"),
    (1, "https://example.com/images/personal_care.png"),
    (2, "https://example.com/images/food_grocery.png"),
    (3, "https://example.com/images/office_supplies.png"),
  ]);

  let categoriesIndex = Map.fromArray<Text, Nat>([
    ("Household", 0),
    ("Personal Care", 1),
    ("Food & Grocery", 2),
    ("Office Supplies", 3),
  ]);

  let seedData = Map.fromArray<Nat, {
    #product : Product;
  }>(
    [
      (0, #product {
        id = 0;
        title = "Household Cleaner";
        description = "All-purpose cleaner for household surfaces";
        price = 9.99;
        category = "Household";
        amazonUrl = "https://www.amazon.com/dp/B07X1KT6LD";
        imageUrl = "https://example.com/images/household.png";
        featured = true;
      }),
      (1, #product {
        id = 1;
        title = "Shampoo";
        description = "Gentle hair cleanser";
        price = 5.99;
        category = "Personal Care";
        amazonUrl = "https://www.amazon.com/dp/B079V6PZ8T";
        imageUrl = "https://example.com/images/personal_care.png";
        featured = false;
      }),
      (2, #product {
        id = 2;
        title = "Organic Snacks";
        description = "Healthy food and grocery items";
        price = 12.49;
        category = "Food & Grocery";
        amazonUrl = "https://www.amazon.com/dp/B07213KKSF";
        imageUrl = "https://example.com/images/food_grocery.png";
        featured = true;
      }),
      (3, #product {
        id = 3;
        title = "Office Chair";
        description = "Comfortable office chair";
        price = 59.99;
        category = "Office Supplies";
        amazonUrl = "https://www.amazon.com/dp/B07X1KT6LD";
        imageUrl = "https://example.com/images/office_supplies.png";
        featured = false;
      }),
      (4, #product {
        id = 4;
        title = "Laundry Detergent";
        description = "Laundry detergent for household use";
        price = 8.49;
        category = "Household";
        amazonUrl = "https://www.amazon.com/dp/B079V6PZ8T";
        imageUrl = "https://example.com/images/household.png";
        featured = false;
      }),
      (5, #product {
        id = 5;
        title = "Toothpaste";
        description = "Dental care product";
        price = 3.99;
        category = "Personal Care";
        amazonUrl = "https://www.amazon.com/dp/B07213KKSF";
        imageUrl = "https://example.com/images/personal_care.png";
        featured = false;
      }),
      (6, #product {
        id = 6;
        title = "Organic Snacks";
        description = "More organic snacks for your grocery needs";
        price = 10.99;
        category = "Food & Grocery";
        amazonUrl = "https://www.amazon.com/dp/B079V6PZ8T";
        imageUrl = "https://example.com/images/food_grocery.png";
        featured = false;
      }),
      (7, #product {
        id = 7;
        title = "Notebook";
        description = "Paper notebook for office supplies";
        price = 4.99;
        category = "Office Supplies";
        amazonUrl = "https://www.amazon.com/dp/B07213KKSF";
        imageUrl = "https://example.com/images/office_supplies.png";
        featured = false;
      }),
      (8, #product {
        id = 8;
        title = "Dish Soap";
        description = "Liquid dish soap for household cleaning";
        price = 2.99;
        category = "Household";
        amazonUrl = "https://www.amazon.com/dp/B07X1KT6LD";
        imageUrl = "https://example.com/images/dish_soap.png";
        featured = false;
      }),
      (9, #product {
        id = 9;
        title = "Shampoo";
        description = "Hair care shampoo for personal care";
        price = 6.79;
        category = "Personal Care";
        amazonUrl = "https://www.amazon.com/dp/B07X1KT6LD";
        imageUrl = "https://example.com/images/shampoo.png";
        featured = false;
      }),
      (10, #product {
        id = 10;
        title = "Organic Snacks";
        description = "Healthy food and grocery snacks";
        price = 12.79;
        category = "Food & Grocery";
        amazonUrl = "https://www.amazon.com/dp/B079V6PZ8T";
        imageUrl = "https://example.com/images/snacks.png";
        featured = false;
      }),
      (11, #product {
        id = 11;
        title = "Office Supplies";
        description = "Various office supply items";
        price = 19.99;
        category = "Office Supplies";
        amazonUrl = "https://www.amazon.com/dp/B07213KKSF";
        imageUrl = "https://example.com/images/office_supplies.png";
        featured = false;
      }),
    ]
  );

  var isInitialized = false;

  public shared ({ caller }) func systemInit() : async () {
    if (isInitialized) {
      Runtime.trap("Backend canister already initialized.");
    };

    seedBackend();

    isInitialized := true;
  };

  func seedBackend() {
    for ((id, entry) in seedData.entries()) {
      switch (entry) {
        case (#product(product)) {
          products.add(id, product);
        };
      };
    };
    nextProductId := products.size();
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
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

  // Product Management Functions (Admin Only)
  public shared ({ caller }) func addProduct(
    title : Text,
    description : Text,
    price : Float,
    category : Text,
    amazonUrl : Text,
    imageUrl : Text,
    featured : Bool,
  ) : async Product {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };

    let product : Product = {
      id = nextProductId;
      title;
      description;
      price;
      category;
      amazonUrl;
      imageUrl;
      featured;
    };

    products.add(product.id, product);
    nextProductId += 1;

    product;
  };

  public shared ({ caller }) func updateProduct(
    productId : ProductId,
    title : Text,
    description : Text,
    price : Float,
    category : Text,
    amazonUrl : Text,
    imageUrl : Text,
    featured : Bool,
  ) : async Product {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };

    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?existingProduct) {
        let updatedProduct : Product = {
          id = productId;
          title;
          description;
          price;
          category;
          amazonUrl;
          imageUrl;
          featured;
        };
        products.add(productId, updatedProduct);
        updatedProduct;
      };
    };
  };

  public shared ({ caller }) func deleteProduct(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };

    if (not products.containsKey(productId)) {
      Runtime.trap("Product not found");
    };
    products.remove(productId);
  };

  // Product Read Functions (Public)
  public query ({ caller }) func getProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(p) {
        p.category == category;
      }
    );
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    products.values().toArray().filter(
      func(p) {
        p.featured;
      }
    );
  };

  public query ({ caller }) func getProductById(productId : ProductId) : async ?Product {
    products.get(productId);
  };

  // Cart Management Functions (User Only)
  public shared ({ caller }) func addToCart(productId : ProductId, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage cart");
    };

    if (quantity <= 0) {
      Runtime.trap("Quantity must be greater than 0");
    };

    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?_) {
        let cart = switch (carts.get(caller)) {
          case (null) { List.empty<CartItem>() };
          case (?existing) { existing };
        };

        var productFound = false;
        var existingProductIndex : ?Nat = null;

        cart.values().enumerate().forEach(
          func(index, item) {
            if (item.productId == productId and existingProductIndex == null) {
              existingProductIndex := ?index;
              productFound := true;
            };
          }
        );

        switch (existingProductIndex) {
          case (?index) {
            cart.put(index, { productId; quantity });
          };
          case (null) {
            cart.add({ productId; quantity });
          };
        };

        carts.add(caller, cart);
      };
    };
  };

  public shared ({ caller }) func removeFromCart(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage cart");
    };

    let cart = switch (carts.get(caller)) {
      case (null) { List.empty<CartItem>() };
      case (?existing) { existing };
    };

    let filtered = cart.filter(
      func(item) {
        item.productId != productId;
      }
    );

    carts.add(caller, filtered);
  };

  public query ({ caller }) func getCart() : async Cart {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cart");
    };

    let cart = switch (carts.get(caller)) {
      case (null) { List.empty<CartItem>() };
      case (?existing) { existing };
    };

    let sortedItems = cart.toArray().sort();
    { items = sortedItems };
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage cart");
    };

    carts.remove(caller);
  };

  public shared ({ caller }) func updateCartQuantity(productId : ProductId, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage cart");
    };

    if (quantity <= 0) {
      Runtime.trap("Quantity must be greater than 0");
    };

    let cart = switch (carts.get(caller)) {
      case (null) { List.empty<CartItem>() };
      case (?existing) { existing };
    };

    var productFound = false;
    var existingProductIndex : ?Nat = null;

    cart.values().enumerate().forEach(
      func(index, item) {
        if (item.productId == productId and existingProductIndex == null) {
          existingProductIndex := ?index;
          productFound := true;
        };
      }
    );

    switch (existingProductIndex) {
      case (?index) {
        cart.put(index, { productId; quantity });
      };
      case (null) {
        cart.add({ productId; quantity });
      };
    };

    carts.add(caller, cart);
  };

  // Admin Helper Functions
  public query ({ caller }) func isAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  public query ({ caller }) func getAdminList() : async [Principal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view admin list");
    };
    // Note: This would require the AccessControl module to expose admin list
    // Since it's not in the interface, we return empty array
    [];
  };

  // Category Functions (Public)
  public query ({ caller }) func listCategories() : async [Text] {
    categories.values().toArray();
  };

  public query ({ caller }) func getCategoryByIndex(index : Nat) : async Text {
    switch (categories.get(index)) {
      case (null) {
        Runtime.trap("Category not found");
      };
      case (?category) { category };
    };
  };

  public query ({ caller }) func listCategoriesWithUrls() : async [(Text, Text)] {
    Array.tabulate<(Text, Text)>(
      categories.size(),
      func(i) {
        let category = switch (categories.get(i)) {
          case (null) { "" };
          case (?c) { c };
        };
        let imageUrl = switch (imageUrls.get(i)) {
          case (null) { "" };
          case (?url) { url };
        };
        (category, imageUrl);
      },
    );
  };

  public query ({ caller }) func getCategoryIndex(category : Text) : async Nat {
    switch (categoriesIndex.get(category)) {
      case (null) {
        Runtime.trap("Category not found");
      };
      case (?index) { index };
    };
  };
};
