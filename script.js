// Fake product database
var products = [
  { name: "Laptop", price: 800 },
  { name: "Cool Hat", price: 15 },
  { name: "Sneakers", price: 50 }
];

// --- LOGIN LOGIC ---
function login() {
  var user = document.getElementById("username").value;
  var pass = document.getElementById("password").value;

  if (user === "user" && pass === "user123") {
    // Save login status to browser memory
    localStorage.setItem("isLoggedIn", "true");
    alert("Login successful!");
    
    // REDIRECT to the store page
    window.location.href = "store.html";
  } else {
    alert("Wrong username or password!");
  }
}

function logout() {
  localStorage.clear(); // Erase all saved data
  alert("You have been logged out!");
  // REDIRECT to login page
  window.location.href = "index.html";
}

// --- STORE LOGIC ---
function loadProducts() {
  // Security check: bounce them back if not logged in
  if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
  }

  var catalogDiv = document.getElementById("catalog");
  var htmlString = "";

  for (var i = 0; i < products.length; i++) {
    htmlString += "<div class='product-card'>";
    htmlString += "<h3>" + products[i].name + "</h3>";
    htmlString += "<p>Price: $" + products[i].price + "</p>";
    htmlString += "<button onclick='addToCart(" + i + ")'>Add to Cart</button>";
    htmlString += "</div>";
  }

  catalogDiv.innerHTML = htmlString;
}

function addToCart(index) {
  // 1. Get the current cart from memory (or make an empty array if it doesn't exist)
  var savedCart = localStorage.getItem("myCart");
  var cartArray = [];
  
  if (savedCart) {
    cartArray = JSON.parse(savedCart); // Convert string back to array
  }

  // 2. Add the new item
  cartArray.push(products[index]);

  // 3. Save it back to memory
  localStorage.setItem("myCart", JSON.stringify(cartArray));
  
  alert(products[index].name + " added to your cart!");
}

// --- CART & CHECKOUT LOGIC ---
function loadCart() {
  // Security check
  if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
  }

  var savedCart = localStorage.getItem("myCart");
  var cartList = document.getElementById("cart-list");
  var totalSpan = document.getElementById("total-price");
  
  if (!savedCart) {
    cartList.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  var cartArray = JSON.parse(savedCart);
  var cartTotal = 0;
  var htmlString = "";

  for (var i = 0; i < cartArray.length; i++) {
    htmlString += "<li>" + cartArray[i].name + " - $" + cartArray[i].price + "</li>";
    cartTotal += cartArray[i].price;
  }

  cartList.innerHTML = htmlString;
  totalSpan.innerText = cartTotal;
}

function checkout() {
  var savedCart = localStorage.getItem("myCart");
  
  if (!savedCart || JSON.parse(savedCart).length === 0) {
    alert("Your cart is empty! Go buy something.");
    window.location.href = "store.html";
    return;
  }

  alert("Thank you for your purchase! Your order is processing.");
  
  // Clear the cart
  localStorage.removeItem("myCart");
  
  // REDIRECT back to the store
  window.location.href = "store.html";
}