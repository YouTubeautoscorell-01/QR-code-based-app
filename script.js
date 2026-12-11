
/* ======================================
   ROYAL RESTAURANT - ORDERING SYSTEM
====================================== */

// CHEF WHATSAPP NUMBER
const CHEF_WHATSAPP = "918733003807";

// FOOD MENU
const foods = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burger",
    price: 149,
    description: "Fresh lettuce, cheese and juicy patty.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 2,
    name: "Cheese Burger",
    category: "Burger",
    price: 179,
    description: "Loaded cheese and grilled burger.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnY5hG51JtHAfTvy0QCG6K49BtqWP6l9pbMv5y4Wq5XuawFOBWyfWdEXSV&s=10"
  },
  {
    id: 3,
    name: "Veg Pizza",
    category: "Pizza",
    price: 249,
    description: "Fresh vegetables and mozzarella.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
  },
  {
    id: 4,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 199,
    description: "Classic cheese and tomato pizza.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
  },
  {
    id: 5,
    name: "Cold Coffee",
    category: "Drinks",
    price: 99,
    description: "Chilled creamy cold coffee.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 6,
    name: "Fresh Juice",
    category: "Drinks",
    price: 89,
    description: "Fresh and refreshing fruit juice.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
  },
  {
    id: 7,
    name: "Chocolate Cake",
    category: "Dessert",
    price: 129,
    description: "Rich and delicious chocolate cake.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
  },
  {
    id: 8,
    name: "Ice Cream",
    category: "Dessert",
    price: 79,
    description: "Creamy and delicious ice cream.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
  }
];

// APP DATA
let cart = {};
let tableNumber = "";
let activeCategory = "All";

// HELPER
function getFood(id) {
  return foods.find(food => food.id === Number(id));
}

function getItemCount() {
  return Object.values(cart).reduce(
    (total, quantity) => total + quantity, 0
  );
}

function getTotal() {
  return foods.reduce((total, food) => {
    return total + food.price * (cart[food.id] || 0);
  }, 0);
}

// TABLE NUMBER CONFIRM
function confirmTable() {
  const input = document.getElementById("tableInput");
  const value = input.value.trim();

  if (!/^[1-9][0-9]{0,2}$/.test(value)) {
    showToast("Please enter a valid table number!");
    input.focus();
    return;
  }

  tableNumber = value;

  document.getElementById("activeTable").textContent =
    "TABLE " + tableNumber;

  document.getElementById("checkoutTable").textContent =
    tableNumber;

  document.getElementById("tableScreen").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");

  renderFoods();
  updateCart();
}

// FOOD MENU
function renderFoods() {
  const grid = document.getElementById("foodGrid");

  const filtered = foods.filter(food =>
    activeCategory === "All" ||
    food.category === activeCategory
  );

  grid.innerHTML = filtered.map(food => {
    const quantity = cart[food.id] || 0;

    return `
      <article class="food-card">

        <img
          class="food-image"
          src="${food.image}"
          alt="${food.name}"
          loading="lazy"
        >

        <div class="food-info">
          <h3>${food.name}</h3>
          <p>${food.description}</p>

          <div class="food-price">₹${food.price}</div>

          <div class="food-controls">

            <div class="qty-control">
              <button onclick="changeQuantity(${food.id},-1)">−</button>
              <span>${quantity}</span>
              <button onclick="changeQuantity(${food.id},1)">+</button>
            </div>

            <button class="add-btn"
              onclick="addToCart(${food.id})">
              ADD +
            </button>

          </div>
        </div>
      </article>
    `;
  }).join("");
}

// CATEGORY FILTER
document.querySelectorAll(".cat-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;

    renderFoods();
  });
});

// ADD TO CART
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;

  updateCart();
  renderFoods();

  showToast("Food added to cart!");
}

// QUANTITY + / -
function changeQuantity(id, amount) {
  cart[id] = (cart[id] || 0) + amount;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  updateCart();
  renderFoods();
}

// UPDATE ALL CART INFORMATION
function updateCart() {
  const count = getItemCount();
  const total = getTotal();

  document.getElementById("headerCount").textContent = count;
  document.getElementById("bottomCount").textContent =
    count + (count === 1 ? " ITEM" : " ITEMS");

  document.getElementById("bottomTotal").textContent =
    "₹" + total;

  const bottomCart = document.getElementById("bottomCart");

  if (count > 0 && tableNumber) {
    bottomCart.classList.remove("hidden");
  } else {
    bottomCart.classList.add("hidden");
  }

  renderCart();
}

// RENDER CART
function renderCart() {
  const container = document.getElementById("cartItems");

  const selected = foods.filter(food => cart[food.id]);

  if (selected.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:50px 10px">
        <div style="font-size:55px">🛒</div>
        <h3>Your Cart is Empty</h3>
        <p style="color:#b8aec9;font-size:12px;margin-top:10px">
          Add delicious food from our menu.
        </p>
      </div>
    `;
  } else {
    container.innerHTML = selected.map(food => `
      <div class="cart-row">

        <img src="${food.image}" alt="${food.name}">

        <div class="cart-details">
          <h4>${food.name}</h4>
          <small>₹${food.price} each</small>

          <div class="cart-actions">
            <button onclick="changeQuantity(${food.id},-1)">−</button>
            <b>${cart[food.id]}</b>
            <button onclick="changeQuantity(${food.id},1)">+</button>
            <button class="remove-btn"
              onclick="removeItem(${food.id})">✕</button>
          </div>
        </div>

        <div class="cart-line-total">
          ₹${food.price * cart[food.id]}
        </div>

      </div>
    `).join("");
  }

  document.getElementById("summaryCount").textContent =
    getItemCount();

  document.getElementById("summarySubtotal").textContent =
    "₹" + getTotal();

  document.getElementById("summaryTotal").textContent =
    "₹" + getTotal();

  document.getElementById("checkoutCount").textContent =
    getItemCount();

  document.getElementById("checkoutTotal").textContent =
    "₹" + getTotal();
}

// REMOVE ITEM
function removeItem(id) {
  delete cart[id];

  updateCart();
  renderFoods();

  showToast("Item removed!");
}

// OPEN CART
function openCart() {
  if (!tableNumber) {
    showToast("Enter table number first!");
    return;
  }

  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("show");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("show");
}

// CHECKOUT
function goCheckout() {
  if (getItemCount() === 0) {
    showToast("Your cart is empty!");
    return;
  }

  closeCart();

  document.getElementById("mainApp").classList.add("hidden");
  document.getElementById("bottomCart").classList.add("hidden");
  document.getElementById("checkoutScreen").classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
  updateCart();
}

// BACK TO CART / MENU
function backToCart() {
  document.getElementById("checkoutScreen").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");

  if (getItemCount() > 0) {
    document.getElementById("bottomCart").classList.remove("hidden");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// WHATSAPP ORDER
function placeOrder() {
  if (!tableNumber) {
    showToast("Table number is missing!");
    return;
  }

  if (getItemCount() === 0) {
    showToast("Please select food first!");
    return;
  }

  const phone = document
    .getElementById("customerPhone")
    .value.trim();

  const note = document
    .getElementById("orderNote")
    .value.trim();

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    showToast("Enter valid 10 digit mobile number!");
    document.getElementById("customerPhone").focus();
    return;
  }

  let message = "";

  message += "👑 *ROYAL RESTAURANT*\n";
  message += "🍽️ *NEW FOOD ORDER*\n";
  message += "━━━━━━━━━━━━━━━━\n\n";

  message += "🏷️ Table Number: " + tableNumber + "\n";
  message += "📱 Customer: " + phone + "\n\n";

  message += "🛒 *ORDER DETAILS*\n\n";

  foods.forEach(food => {
    const quantity = cart[food.id] || 0;

    if (quantity > 0) {
      message += "▪ " + food.name + "\n";
      message += "  " + quantity + " x ₹" + food.price;
      message += " = ₹" + (quantity * food.price) + "\n\n";
    }
  });

  message += "━━━━━━━━━━━━━━━━\n";
  message += "📦 Total Items: " + getItemCount() + "\n";
  message += "💰 *TOTAL: ₹" + getTotal() + "*\n";

  if (note) {
    message += "\n📝 Special Instructions:\n" + note + "\n";
  }

  message += "\nPlease confirm this order.";
  message += "\nThank you! ❤️";

  const whatsappURL =
    "https://wa.me/" + CHEF_WHATSAPP +
    "?text=" + encodeURIComponent(message);

  window.location.href = whatsappURL;
}

// TOAST
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// INITIAL APP STATE
renderFoods();
updateCart();
                                
