// Main global scripts

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Cart Drawer Logic
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartOpenBtns = document.querySelectorAll('.cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');

  function openCart() {
    if(cartDrawer && cartOverlay) {
      cartDrawer.classList.remove('drawer-closed');
      cartDrawer.classList.add('drawer-open');
      cartOverlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  }

  function closeCart() {
    if(cartDrawer && cartOverlay) {
      cartDrawer.classList.remove('drawer-open');
      cartDrawer.classList.add('drawer-closed');
      cartOverlay.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  cartOpenBtns.forEach(btn => btn.addEventListener('click', openCart));
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Cart State tracking
  let cart = JSON.parse(localStorage.getItem('soulcrafted_cart')) || [];
  
  function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartCountEls = document.querySelectorAll('.cart-count');
    const progressFill = document.getElementById('free-shipping-progress');
    const progressText = document.getElementById('free-shipping-text');
    
    let subtotal = 0;
    let itemCount = 0;

    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = '';
      
      if(cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-gray-500 text-center py-8">Your cart is empty.</p>';
      } else {
        cart.forEach((item, index) => {
          subtotal += item.price * item.quantity;
          itemCount += item.quantity;

          const itemEl = document.createElement('div');
          itemEl.className = 'flex gap-4 py-4 border-b border-gray-100';
          itemEl.innerHTML = `
            <div class="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
              <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
            </div>
            <div class="flex-1">
              <h4 class="font-serif text-sm font-medium text-brand-charcoal">${item.title}</h4>
              <div class="flex justify-between items-center mt-2">
                <div class="flex items-center border border-gray-200 rounded">
                  <button class="px-2 py-1 text-gray-500 hover:text-brand-charcoal decrement-btn" data-index="${index}">-</button>
                  <span class="px-2 text-sm">${item.quantity}</span>
                  <button class="px-2 py-1 text-gray-500 hover:text-brand-charcoal increment-btn" data-index="${index}">+</button>
                </div>
                <p class="text-sm font-medium">₹${item.price.toLocaleString()}</p>
              </div>
              <button class="text-xs text-brand-terracotta mt-2 hover:underline remove-btn" data-index="${index}">Remove</button>
            </div>
          `;
          cartItemsContainer.appendChild(itemEl);
        });
      }
    } else {
      // Even if drawer isn't rendered properly, calculate counts
      cart.forEach(item => {
        subtotal += item.price * item.quantity;
        itemCount += item.quantity;
      });
    }

    // Update Counts
    cartCountEls.forEach(el => el.textContent = itemCount);
    
    // Update Subtotal
    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
    }

    // Progress Bar
    const threshold = 1799;
    if (progressFill && progressText) {
      let percentage = (subtotal / threshold) * 100;
      if (percentage > 100) percentage = 100;
      progressFill.style.width = `${percentage}%`;

      if (subtotal >= threshold) {
        progressText.innerHTML = `<span class="text-brand-gold font-medium">Congratulations!</span> You've unlocked a Free Handmade Message Bottle.`;
      } else {
        const remaining = threshold - subtotal;
        progressText.innerHTML = `Add <span class="font-medium">₹${remaining.toLocaleString()}</span> more to unlock a Free Message Bottle!`;
      }
    }

    // Attach listeners to dynamic buttons
    document.querySelectorAll('.increment-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.target.getAttribute('data-index');
        cart[idx].quantity += 1;
        saveCart();
      });
    });
    
    document.querySelectorAll('.decrement-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.target.getAttribute('data-index');
        if (cart[idx].quantity > 1) {
          cart[idx].quantity -= 1;
        } else {
          cart.splice(idx, 1);
        }
        saveCart();
      });
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.target.getAttribute('data-index');
        cart.splice(idx, 1);
        saveCart();
      });
    });
  }

  function saveCart() {
    localStorage.setItem('soulcrafted_cart', JSON.stringify(cart));
    updateCartUI();
  }

  // Global Add to Cart
  window.addToCart = function(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    openCart();
  };

  updateCartUI();
});
