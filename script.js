// Sample Data
let products = [
    { id: 1, name: "Smart Watch", price: 2500, cat: "Electronics", rating: 4.5, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", desc: "Premium smart watch with heart rate monitor." },
    { id: 2, name: "Canvas Shoes", price: 1800, cat: "Shoes", rating: 4.0, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", desc: "Comfortable red canvas sneakers." },
    { id: 3, name: "Cotton T-Shirt", price: 1200, cat: "Clothes", rating: 4.8, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab", desc: "100% pure cotton breathable shirt." }
];

let cart = [];

// Navigation Logic
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(pageId).style.display = 'block';
    if(pageId === 'products') renderProducts(products);
}

// Render Product List
function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>KES ${p.price}</p>
            <p>⭐ ${p.rating}</p>
            <button class="btn" onclick="viewProduct(${p.id})">View Product</button>
            <button class="btn secondary" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Single Product View
function viewProduct(id) {
    const p = products.find(x => x.id === id);
    const details = document.getElementById('productDetails');
    details.innerHTML = `
        <img src="${p.img}">
        <div>
            <h1>${p.name}</h1>
            <h2 style="color: #e67e22">KES ${p.price}</h2>
            <p>${p.desc}</p>
            <label>Quantity: </label>
            <input type="number" id="qty" value="1" min="1" style="width:50px">
            <br><br>
            <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="btn secondary">Buy Now</button>
            <p style="margin-top:20px; font-size: 0.9rem;">Standard Delivery: 2-3 Business Days</p>
        </div>
    `;
    showPage('single-product');
}

// Search Logic
function searchProduct() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    showPage('products');
    renderProducts(filtered);
}

// Cart Logic
function addToCart(id) {
    const p = products.find(x => x.id === id);
    cart.push(p);
    updateCartUI();
    alert(p.name + " added to cart!");
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cartItems');
    let total = 0;
    cartItems.innerHTML = cart.map((p, index) => {
        total += p.price;
        return `<div style="display:flex; justify-content:space-between; background:white; padding:10px; margin-bottom:5px;">
            <span>${p.name} - KES ${p.price}</span>
            <button onclick="removeItem(${index})" style="color:red; border:none; background:none; cursor:pointer;">Remove</button>
        </div>`;
    }).join('');
    document.getElementById('totalPrice').innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Admin Logic
function adminAddProduct() {
    const name = document.getElementById('adminPName').value;
    const price = parseInt(document.getElementById('adminPPrice').value);
    const img = document.getElementById('adminPImg').value;
    
    if(name && price && img) {
        products.push({ id: Date.now(), name, price, img, rating: 5.0, desc: "New item added by admin." });
        alert("Product Uploaded Successfully!");
        showPage('products');
    }
}

// Initialize
renderProducts(products);