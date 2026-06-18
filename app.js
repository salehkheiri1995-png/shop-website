const products = [
  { id:1, name:'ایرپاد پرو Max', emoji:'🎧', category:'electronics', price:2800000, oldPrice:3500000, stars:5, reviews:128, badge:'تخفیف ویژه' },
  { id:2, name:'ساعت هوشمند Galaxy', emoji:'⌚', category:'electronics', price:4200000, oldPrice:5000000, stars:4, reviews:94, badge:'پرفروش' },
  { id:3, name:'لپ‌تاپ UltraBook', emoji:'💻', category:'electronics', price:32000000, oldPrice:38000000, stars:5, reviews:67, badge:'جدید' },
  { id:4, name:'پیراهن کتان', emoji:'👔', category:'clothing', price:450000, oldPrice:600000, stars:4, reviews:210, badge:'تخفیف' },
  { id:5, name:'کفش اسپرت نایک', emoji:'👟', category:'clothing', price:1800000, oldPrice:2200000, stars:5, reviews:183, badge:'پرفروش' },
  { id:6, name:'کیف چرم', emoji:'👜', category:'clothing', price:980000, oldPrice:1200000, stars:4, reviews:75, badge:'محبوب' },
  { id:7, name:'قهوه‌ساز دلونگی', emoji:'☕', category:'home', price:3400000, oldPrice:4000000, stars:5, reviews:149, badge:'تخفیف ویژه' },
  { id:8, name:'جارو رباتیک', emoji:'🤖', category:'home', price:7500000, oldPrice:9000000, stars:4, reviews:88, badge:'جدید' },
  { id:9, name:'ست دکوراسیون', emoji:'🪴', category:'home', price:850000, oldPrice:1100000, stars:4, reviews:52, badge:'' },
];

let cart = [];

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = list.map(p => `
    <div class="product-card" data-cat="${p.category}">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <h3>${p.name}</h3>
        <div class="product-meta">
          <span class="stars">${'★'.repeat(p.stars)}${'☆'.repeat(5-p.stars)}</span>
          <span class="reviews">(${p.reviews.toLocaleString('fa-IR')} نظر)</span>
        </div>
        <div class="product-price">
          <span class="price-new">${p.price.toLocaleString('fa-IR')}</span>
          <span class="price-old">${p.oldPrice.toLocaleString('fa-IR')}</span>
        </div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">🛒 افزودن به سبد</button>
      </div>
    </div>
  `).join('');
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat === 'all' ? products : products.filter(p => p.category === cat));
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCart();
  showToast(`${product.name} به سبد اضافه شد ✅`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
}

function updateCart() {
  document.getElementById('cartCount').textContent = cart.reduce((s,c)=>s+c.qty,0);
  const itemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p style="text-align:center;color:#aaa;margin-top:40px">سبد خرید خالی است</p>';
  } else {
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <span class="cart-item-emoji">${c.emoji}</span>
        <div class="cart-item-info">
          <h4>${c.name} ${c.qty > 1 ? `(${c.qty.toLocaleString('fa-IR')})` : ''}</h4>
          <p>${(c.price * c.qty).toLocaleString('fa-IR')} تومان</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${c.id})"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
  }
  const total = cart.reduce((s,c)=>s+(c.price*c.qty),0);
  document.getElementById('cartTotal').textContent = total.toLocaleString('fa-IR');
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('active');
  document.getElementById('cartOverlay').classList.toggle('active');
}

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) { toast = document.createElement('div'); toast.className='toast'; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function submitForm(e) {
  e.preventDefault();
  showToast('پیام شما ارسال شد! ✉️');
  e.target.reset();
}

// Init
renderProducts(products);
updateCart();