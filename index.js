// Sample Products Data
const products = [
  // --- Cakes (7 Items) ---
  { id: 1, name: "Chocolate Crunch Cake", category: "Cakes", price: 1600, rating: "4.9", image: "images/chocolate-crunch.png", description: "Rich chocolate sponge layered with crunchy praline and smooth chocolate cream frosting." },
  { id: 2, name: "Mango Dessert Box", category: "Cakes", price: 1250, rating: "4.8", image: "images/mango-box.png", description: "Fresh mango chunks layered with light sponge, whipped cream, and mango glaze in a box." },
  { id: 3, name: "Mango Tri-Milk Cake", category: "Cakes", price: 1800, rating: "4.9", image: "images/mango-trimilk.png", description: "Ultra-moist three-milk sponge cake topped with fresh juicy mango slices and glaze." },
  { id: 4, name: "Chocolate Cherry Cake", category: "Cakes", price: 1750, rating: "4.7", image: "images/chocolate-cherry.png", description: "Classic chocolate sponge filled with rich cherry compote and chocolate fudge frosting." },
  { id: 5, name: "Chocolate Cake", category: "Cakes", price: 1500, rating: "4.8", image: "images/chocolate-cake.png", description: "Decadent multi-layered chocolate cake smothered in smooth, glossy chocolate ganache." },
  { id: 6, name: "Royal Red Velvet Cake", category: "Cakes", price: 1900, rating: "4.9", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&auto=format&fit=crop&q=80", description: "Classic red velvet sponge layered with cream cheese frosting and decorated with fresh flowers." },
  { id: 7, name: "Vanilla Bean Dream Cake", category: "Cakes", price: 1650, rating: "4.8", image: "images/vanilla-cake.png", description: "Soft vanilla sponge layered with velvety cream and decorated with delicate white chocolate flowers." },

  // --- Sweets (8 Items) ---
  { id: 8, name: "Special Khoya Barfi", category: "Sweets", price: 800, rating: "4.7", image: "images/khoya-barfi.jpg", description: "Rich, dense, and sweet khoya barfi garnished with silver leaf and pistachios." },
  { id: 9, name: "Motichoor Ladoo", category: "Sweets", price: 700, rating: "4.8", image: "images/motichoor-ladoo.jpg", description: "Fine pearl-like gram flour droplets bound together with cardamom flavor." },
  { id: 10, name: "Classic Gulab Jamun", category: "Sweets", price: 600, rating: "4.9", image: "images/gulab-jamun.jfif", description: "Warm, juicy fried milk-solid balls soaked in fragrant cardamom sugar syrup." },
  { id: 11, name: "Badam Halwa Bowl", category: "Sweets", price: 550, rating: "4.6", image: "images/badam-halwa.jfif", description: "Slow-cooked rich almond halwa prepared in pure desi ghee and garnished with nuts." },
  { id: 12, name: "Crispy Desi Jalebi", category: "Sweets", price: 450, rating: "4.8", image: "images/jalebi.png", description: "Crunchy, spiral-shaped deep-fried batter soaked in saffron sugar syrup." },
  { id: 13, name: "Classic Kaju Katli", category: "Sweets", price: 1100, rating: "4.9", image: "images/kaju-katli.jpg", description: "Premium diamond-shaped cashew fudge decorated with edible silver foil." },
  { id: 14, name: "Royal Desi Platter", category: "Sweets", price: 1550, rating: "5.0", image: "images/desi plater.jfif", description: "An exquisite royal assortment of traditional baklava, barfi, and premium festive sweets." },
  { id: 15, name: "Grand Festive Gift Box", category: "Sweets", price: 1950, rating: "5.0", image: "images/gift-box.jfif", description: "An elegant festive gift box packed with premium traditional mithai, ladoos, and barfi assortment." },

  // --- Fast Food (8 Items) ---
  { id: 16, name: "Cheesy Pizza Slice", category: "Fast Food", price: 300, rating: "4.6", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80", description: "Hot baked pizza slice loaded with melting mozzarella cheese and chicken chunks." },
  { id: 17, name: "Crispy Chicken Wings (6pcs)", category: "Fast Food", price: 550, rating: "4.8", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&auto=format&fit=crop&q=80", description: "Spicy, crispy fried wings served with tangy garlic mayo dip." },
  { id: 18, name: "Club Sandwich with Fries", category: "Fast Food", price: 500, rating: "4.7", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80", description: "Triple-decker grilled sandwich filled with chicken, egg, and coleslaw." },
  { id: 19, name: "Jumbo Beef Burger", category: "Fast Food", price: 600, rating: "4.8", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80", description: "Juicy grilled beef patty with smoked cheese, onions, and BBQ sauce." },
  { id: 20, name: "Street Style Pani Puri", category: "Fast Food", price: 350, rating: "4.8", image: "images/pani-puri.jfif", description: "Crispy hollow puris served with spiced potato filling, tangy tamarind water, and spicy mint water." },
  { id: 21, name: "Special Chicken Biryani", category: "Fast Food", price: 450, rating: "4.9", image: "images/biryani.jfif", description: "Aromatic basmati rice layered with succulent spiced chicken chunks, herbs, and traditional spices." },
  { id: 22, name: "Crispy Chicken Tacos", category: "Fast Food", price: 480, rating: "4.7", image: "images/tacos.jfif", description: "Crunchy taco shells filled with seasoned chicken, fresh lettuce, tomatoes, and creamy sauce." },
  { id: 23, name: "Juicy Chicken Malai Boti", category: "Fast Food", price: 650, rating: "4.9", image: "images/malai-boti.jfif", description: "Tender chicken skewers marinated in rich cream, yogurt, and mild spices, grilled to perfection." },

  // --- Bakery Items (8 Items) ---
  { id: 24, name: "Butter Croissant", category: "Bakery Items", price: 200, rating: "4.8", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80", description: "Flaky, buttery French-style croissant baked to golden perfection." },
  { id: 25, name: "Chicken Mayo Roll", category: "Bakery Items", price: 220, rating: "4.7", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80", description: "Soft baked roll packed with shredded chicken and creamy mayo stuffing." },
  { id: 26, name: "Bakery Petis", category: "Bakery Items", price: 160, rating: "4.8", image: "images/petis.jfif", description: "Golden-brown flaky puff pastry layers stacked together with a savory delicious filling." },
  { id: 27, name: "Assorted Donuts", category: "Bakery Items", price: 280, rating: "4.9", image: "images/donuts.jfif", description: "Soft fluffy donuts topped with colorful sprinkles, chocolate glaze, and crunchy nuts." },
  { id: 28, name: "Delight Cupcakes", category: "Bakery Items", price: 240, rating: "4.8", image: "images/cupcakes.jfif", description: "Moist cupcakes topped with rich buttercream frosting and chocolate curls." },
  { id: 29, name: "Soft Bread Loaf", category: "Bakery Items", price: 150, rating: "4.7", image: "images/soft-bread.jfif", description: "Freshly baked warm artisanal bread loaf with a soft crumb and golden crust." },
  { id: 30, name: "Crispy Khari Toast", category: "Bakery Items", price: 200, rating: "4.6", image: "images/khari-toast.jfif", description: "Light, crunchy, and buttery puff pastry toast perfect for your evening tea." },
  { id: 31, name: "Artisanal Bread Deal", category: "Bakery Items", price: 450, rating: "4.9", image: "images/bread-deal.jfif", description: "An assorted collection of freshly baked artisan breads, loaves, buns, and crispy rolls." },

  // --- Cookies & Ice Cream (11 Items) ---
  { id: 32, name: "Almond Biscotti Cookies", category: "Cookies & Ice Cream", price: 250, rating: "4.5", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80", description: "Crunchy double-baked almond cookies, ideal for evening tea times." },
  { id: 33, name: "Choco-Chip Cookie Pack", category: "Cookies & Ice Cream", price: 300, rating: "4.8", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80", description: "Chewy butter cookies packed with rich chocolate chunks." },
  { id: 34, name: "Strawberry Swirl Ice Cream", category: "Cookies & Ice Cream", price: 320, rating: "4.6", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&auto=format&fit=crop&q=80", description: "Fresh strawberry ice cream swirled with fruity berry syrup." },
  { id: 35, name: "Vanilla Almond Crunch Scoop", category: "Cookies & Ice Cream", price: 320, rating: "4.7", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&auto=format&fit=crop&q=80", description: "Classic french vanilla ice cream loaded with roasted almonds." },
  { id: 36, name: "Classic Butter Cookies", category: "Cookies & Ice Cream", price: 280, rating: "4.8", image: "images/butter-cookie.jfif", description: "Stack of golden-baked rich butter cookies with a melt-in-the-mouth texture." },
  { id: 37, name: "Double Chocolate Cookies", category: "Cookies & Ice Cream", price: 310, rating: "4.9", image: "images/chocolate-cookie.jfif", description: "Decadent chocolate cookies loaded with rich cocoa and chocolate chunks." },
  { id: 38, name: "Coconut Macaroon Cookies", category: "Cookies & Ice Cream", price: 290, rating: "4.7", image: "images/coconut-cookie.jfif", description: "Crispy and fragrant flower-shaped coconut cookies baked to perfection." },
  { id: 39, name: "Trio Cookie Assortment", category: "Cookies & Ice Cream", price: 350, rating: "4.8", image: "images/3-diffrent-cookies.jfif", description: "A delightful selection of three distinct cookie flavors in one pack." },
  { id: 40, name: "Mix Bakery Cookies Box", category: "Cookies & Ice Cream", price: 550, rating: "4.9", image: "images/mix-cookies.jfif", description: "An assortment of traditional butter, chocolate, and glazed cookies." },
  { id: 41, name: "Grand Cookie Gift Platter", category: "Cookies & Ice Cream", price: 850, rating: "5.0", image: "images/all-cookies-deal.jfif", description: "A grand platter loaded with all-time favorite assorted premium cookies." },
  { id: 42, name: "Assorted Party Sundae Cups", category: "Cookies & Ice Cream", price: 460, rating: "4.9", image: "images/sundae_2.jfif", description: "A collection of delightful sundae cups featuring chocolate, fudge, and berry flavors." }
];

// Category Descriptions
const categoryDescriptions = {
  "all": { title: "Our Complete Menu", desc: "Explore our wide range of freshly baked goods, sweet treats, and savory fast food items." },
  "Cakes": { title: "Delicious Cakes", desc: "Handcrafted celebration and layered cakes made with premium chocolate, fresh cream, and rich frostings." },
  "Sweets": { title: "Traditional Sweets", desc: "Authentic desi mithai, barfis, and warm gulab jamuns prepared with pure desi ghee." },
  "Fast Food": { title: "Crispy Fast Food", desc: "Juicy burgers, cheesy pizza slices, spicy fast food, and savory cravings." },
  "Bakery Items": { title: "Fresh Bakery Items", desc: "Buttery croissants, rolls, petis, donuts, cupcakes, fresh bread, khari toast, and bread deals." },
  "Cookies & Ice Cream": { title: "Cookies & Ice Cream", desc: "Crunchy butter/chocolate cookies, assorted gift boxes, and creamy ice cream scoops & sundaes." }
};

let cart = JSON.parse(localStorage.getItem('cozy_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  
  if (document.getElementById('productsGrid')) {
    filterProducts('all');
  }
  if (document.getElementById('productDetailsContainer')) {
    renderProductDetails();
  }
  if (document.getElementById('cartContainer')) {
    renderCart();
  }
});

function updateCartCount() {
  const countElements = document.querySelectorAll('#cartCount');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countElements.forEach(el => el.textContent = totalItems);
  localStorage.setItem('cozy_cart', JSON.stringify(cart));
}

function filterProducts(categoryName) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.style.background = 'var(--bg-card)';
    btn.style.color = '#fff';
    btn.style.borderColor = 'var(--border-color)';
    
    if (btn.textContent.trim().toLowerCase() === categoryName.toLowerCase() || 
       (categoryName === 'all' && btn.textContent.trim().toLowerCase() === 'all')) {
      btn.style.background = 'var(--primary-color)';
      btn.style.borderColor = 'var(--primary-color)';
    }
  });

  const headerContainer = document.getElementById('categoryHeader');
  const info = categoryDescriptions[categoryName] || categoryDescriptions["all"];
  
  if (headerContainer) {
    headerContainer.innerHTML = `
      <h2 style="font-family:'Playfair Display',serif; font-size:2.2rem; color:#fff; margin-bottom:0.4rem;">${info.title}</h2>
      <p style="color:var(--text-gray); font-size:1rem; max-width:600px; margin:0 auto;">${info.desc}</p>
    `;
  }

  let itemsToRender = categoryName === 'all' ? products : products.filter(p => p.category === categoryName);
  renderProducts(itemsToRender);
}

function renderProducts(itemsToRender) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  
  grid.innerHTML = itemsToRender.map(p => `
    <div class="product-card">
      <div class="product-img-box" onclick="viewProduct(${p.id})" style="cursor:pointer;">
        <img src="${p.image}" alt="${p.name}">
        <span class="product-rating"><i class="fa-solid fa-star" style="color:var(--primary-color);"></i> ${p.rating}</span>
      </div>
      <div class="product-content">
        <h3 class="product-title" onclick="viewProduct(${p.id})" style="cursor:pointer;">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">Rs. ${p.price}</span>
          <button class="add-to-cart-btn" onclick="addToCart(${p.id})" title="Add to Cart">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function viewProduct(id) {
  localStorage.setItem('selected_product_id', id);
  window.location.href = 'product-details.html';
}

function renderProductDetails() {
  const container = document.getElementById('productDetailsContainer');
  if (!container) return;
  
  const productId = localStorage.getItem('selected_product_id') || 1;
  const product = products.find(p => p.id == productId) || products[0];

  container.innerHTML = `
    <div class="product-details-img">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-details-info">
      <span class="sub-heading">Rating: ${product.rating} <i class="fa-solid fa-star" style="color:var(--primary-color);"></i></span>
      <h2>${product.name}</h2>
      <span class="price">Rs. ${product.price}</span>
      <p>${product.description}</p>
      <button class="btn-primary" onclick="addToCart(${product.id})" style="padding: 0.8rem 2rem;">
        <i class="fa-solid fa-cart-shopping"></i> Add to Cart
      </button>
    </div>
  `;
}

function addToCart(productId) {
  const product = products.find(p => p.id == productId);
  const existing = cart.find(item => item.id == productId);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  updateCartCount();
  alert(`${product.name} added to your shopping cart!`);
}

function renderCart() {
  const container = document.getElementById('cartContainer');
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; background: var(--bg-card); border-radius: 12px; border: 1px solid var(--border-color);">
        <i class="fa-solid fa-cart-shopping" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
        <h3 style="font-family:'Playfair Display',serif; color:#fff; margin-bottom:0.5rem;">Your cart is empty</h3>
        <p style="color: var(--text-gray); margin-bottom: 1.5rem;">Explore our menu and add some delicious items.</p>
        <a href="products.html" class="btn-primary">Browse Menu</a>
      </div>
    `;
    return;
  }

  let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let delivery = 150;
  let total = subtotal + delivery;

  container.innerHTML = `
    <div class="cart-items-list">
      ${cart.map(item => `
        <div class="cart-item-card" style="display:flex; align-items:center; justify-content:space-between; background:var(--bg-card); border:1px solid var(--border-color); padding:1rem; border-radius:8px; margin-bottom:1rem;">
          <div style="display:flex; align-items:center; gap:1rem;">
            <img src="${item.image}" alt="${item.name}" style="width:70px; height:70px; object-fit:cover; border-radius:6px;">
            <div>
              <h4 style="font-family:'Playfair Display',serif; color:#fff; font-size:1rem;">${item.name}</h4>
              <span style="color:var(--primary-color); font-weight:600; font-size:0.9rem;">Rs. ${item.price}</span>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:1rem;">
            <div style="display:flex; align-items:center; gap:0.5rem; background:var(--bg-dark); padding:0.3rem 0.8rem; border-radius:20px; border:1px solid var(--border-color);">
              <button onclick="changeQty(${item.id}, -1)" style="background:none; border:none; color:#fff; cursor:pointer;"><i class="fa-solid fa-minus"></i></button>
              <span style="font-weight:600; color:#fff;">${item.quantity}</span>
              <button onclick="changeQty(${item.id}, 1)" style="background:none; border:none; color:#fff; cursor:pointer;"><i class="fa-solid fa-plus"></i></button>
            </div>
            <button onclick="removeItem(${item.id})" style="background:none; border:none; color:var(--text-gray); cursor:pointer;" title="Remove"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        </div>
      `).join('')}
    </div>
    
    <div class="cart-summary" style="background:var(--bg-card); border:1px solid var(--border-color); padding:1.5rem; border-radius:12px; height:fit-content;">
      <h3 style="font-family:'Playfair Display',serif; color:#fff; margin-bottom:1rem;">Order Summary</h3>
      <div style="display:flex; justify-content:space-between; color:var(--text-gray); margin-bottom:0.8rem; font-size:0.9rem;">
        <span>Subtotal</span>
        <span>Rs. ${subtotal}</span>
      </div>
      <div style="display:flex; justify-content:space-between; color:var(--text-gray); margin-bottom:1rem; font-size:0.9rem;">
        <span>Delivery Charges</span>
        <span>Rs. ${delivery}</span>
      </div>
      <hr style="border:0; border-top:1px solid var(--border-color); margin-bottom:1rem;">
      <div style="display:flex; justify-content:space-between; color:#fff; font-weight:700; font-size:1.1rem; margin-bottom:1.5rem;">
        <span>Total Amount</span>
        <span style="color:var(--primary-color);">Rs. ${total}</span>
      </div>
      <button onclick="proceedToCheckout()" class="btn-primary" style="width:100%; text-align:center; padding:0.8rem;">Proceed to Checkout</button>
    </div>
  `;
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id == id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id != id);
    }
  }
  updateCartCount();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id != id);
  updateCartCount();
  renderCart();
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  window.location.href = 'checkout.html';
}

function handleCheckout(event) {
  event.preventDefault();
  alert("Order Placed Successfully! Thank you for choosing Cozy Bakers.");
  localStorage.removeItem('cozy_cart');
  window.location.href = 'products.html';
}