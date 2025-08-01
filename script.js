const cart = [];
const cartButton = document.getElementById('cartButton');
const cartModal = document.getElementById('cartModal');
const cartItemsList = document.getElementById('cartItems');
const clearCartBtn = document.getElementById('clearCartBtn');
const closeBtn = document.querySelector('.close-btn');
const cartTotalDisplay = document.getElementById('cartTotal'); // Add this div in your modal

// Add to cart button handler
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', e => {
    const product = e.target.closest('.product');
    const id = product.getAttribute('data-id');
    const name = product.querySelector('h3').innerText;
    const price = parseFloat(product.querySelector('p').innerText.replace('$',''));

    // Add item to cart array
    cart.push({ id, name, price });
    updateCartUI();
  });
});

// Update cart count display
function updateCartUI() {
  cartButton.innerText = `🛒 Cart (${cart.length})`;
}

// Show cart modal on cart button click
cartButton.addEventListener('click', () => {
  renderCartItems();
  cartModal.classList.remove('hidden');
});

// Close modal function
closeBtn.addEventListener('click', () => {
  cartModal.classList.add('hidden');
});

// Close modal on clicking outside modal content
cartModal.addEventListener('click', (e) => {
  if(e.target === cartModal){
    cartModal.classList.add('hidden');
  }
});

// Render cart items in modal
function renderCartItems() {
  cartItemsList.innerHTML = '';

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<li>Your cart is empty</li>';
    clearCartBtn.style.display = 'none';
    cartTotalDisplay.innerText = 'Total: $0';
    return;
  }

  clearCartBtn.style.display = 'block';

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Remove';
    deleteBtn.classList.add('delete-item-btn');
    deleteBtn.addEventListener('click', () => {
      removeFromCart(index);
    });

    li.appendChild(deleteBtn);
    cartItemsList.appendChild(li);
  });

  // Display total amount
  cartTotalDisplay.innerText = `Total: $${total}`;
}

// Remove item from cart by index
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
  renderCartItems();
}

// Clear all cart items
clearCartBtn.addEventListener('click', () => {
  cart.length = 0; // clear array
  updateCartUI();
  renderCartItems();
});
