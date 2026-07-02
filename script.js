// ==========================================
// 1. STICKY NAVBAR EFFECT
// ==========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ==========================================
// 2. SHOPPING CART & UI LOGIC
// ==========================================
let cart = JSON.parse(localStorage.getItem("saapaduCart")) || [];

// Updates the number on the top navbar cart button
function updateCartCount() {
  const countElement = document.getElementById("cartCount");
  if (countElement) {
    let totalItems = 0;
    for (let i = 0; i < cart.length; i++) {
      totalItems += cart[i].quantity;
    }
    countElement.innerText = totalItems;
  }
}

// Triggers when the user clicks "Add" the very first time
function addFirstItem(itemName, itemPrice, uiElementId) {
  cart.push({ name: itemName, price: itemPrice, quantity: 1 });
  
  localStorage.setItem("saapaduCart", JSON.stringify(cart));
  updateCartCount();
  updateItemUI(itemName, uiElementId);
}

// Triggers when the user clicks + or -
function changeQuantity(itemName, change, uiElementId) {
  let item = cart.find(i => i.name === itemName);
  
  if (item) {
    item.quantity += change;
    
    // If quantity hits 0, remove the item entirely
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.name !== itemName);
    }
  }
  
  localStorage.setItem("saapaduCart", JSON.stringify(cart));
  updateCartCount();
  updateItemUI(itemName, uiElementId);
}

// Physically changes the button to a counter on the screen
function updateItemUI(itemName, uiElementId) {
  const container = document.getElementById(uiElementId);
  if (!container) return;

  const addBtn = container.querySelector('.add-btn');
  const qtyControls = container.querySelector('.quantity-controls');
  const qtyDisplay = container.querySelector('.qty-display');

  let item = cart.find(i => i.name === itemName);

  if (item && item.quantity > 0) {
    // Hide "Add", Show Counter
    addBtn.style.display = 'none';
    qtyControls.style.display = 'flex';
    qtyDisplay.innerText = item.quantity; 
  } else {
    // Show "Add", Hide Counter
    addBtn.style.display = 'block'; 
    qtyControls.style.display = 'none';
  }
}

// Run this when the page loads so the cart count is accurate
updateCartCount();

// Remember the button states if the user refreshes the page
window.onload = () => {
  updateItemUI('Chettinad Chicken', 'ui-chicken');
  updateItemUI('Ghee Roast Dosa', 'ui-dosa'); 
  updateItemUI('Filter Kaapi', 'ui-coffee');  
};

// ==========================================
// 3. CHECKOUT LOGIC
// ==========================================
function clearCart() {
  cart = []; 
  localStorage.removeItem("saapaduCart"); 
  updateCartCount(); 
  
  // Reset the UI buttons back to "Add"
  updateItemUI('Chettinad Chicken', 'ui-chicken');
  updateItemUI('Ghee Roast Dosa', 'ui-dosa'); 
  updateItemUI('Filter Kaapi', 'ui-coffee');  
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your leaf is empty! Please add some food first.");
    return; 
  }

  alert("Your order is placed! 🌿 Our chefs are starting on it now.");
  clearCart(); 
}