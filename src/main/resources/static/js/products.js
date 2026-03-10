/* ─────────────────────────────────────────
   VELOUR — products.js
   All API calls are UNCHANGED.
   ───────────────────────────────────────── */

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// ── Toast ──────────────────────────────
function showToast(message, emoji) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<span>${emoji}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('out');
        setTimeout(() => toast.remove(), 320);
    }, 2800);
}

// ── Related card reveal ────────────────
function observeRelated() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.related-card-wrap').forEach(el => io.observe(el));
}

// ── Load Product ───────────────────────  [HTTP UNCHANGED]
async function loadProduct() {

    const response = await fetch(`http://localhost:8080/api/products/id/${productId}`);
    const product = await response.json();

    // Breadcrumb
    const bcName = document.getElementById('bc-name');
    if (bcName) bcName.textContent = product.name;

    // Category tag
    const catTag = document.getElementById('product-category-tag');
    if (catTag && product.category) catTag.textContent = product.category.name || 'Collection';

    // Name
    const nameEl = document.getElementById('product-name');
    nameEl.innerHTML = '';
    nameEl.textContent = product.name;

    // Description
    const descEl = document.getElementById('product-description');
    descEl.innerHTML = '';
    descEl.textContent = product.description;

    // Price
    document.getElementById('product-price').innerHTML =
        `<div id="product-price" style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:600;color:#1a1a1a;letter-spacing:0.02em;margin-bottom:10px;">&#8377; ${product.price}</div>`;

    // Image
    const img = document.getElementById('product-image');
    img.src = 'http://localhost:8080/uploads/' + product.imageUrl;
    img.onload = () => img.classList.add('loaded');

    // Stock Status
    const stockStatus = document.getElementById('stock-status');
    const cartButton  = document.querySelector('.btn-add-cart');

    if (product.quantity > 0) {
        stockStatus.innerHTML = `
            <span class="stock-dot" style="background:#3a7c3a;"></span>
            <span style="color:#3a7c3a;">In Stock</span>
            <span style="color:#8a8278;font-weight:300;">(${product.quantity} available)</span>`;
    } else {
        stockStatus.innerHTML = `
            <span class="stock-dot" style="background:#8a2a2a;"></span>
            <span style="color:#8a2a2a;">Out of Stock</span>`;
        cartButton.disabled = true;
        cartButton.querySelector('span').textContent = 'Currently Unavailable';
    }

    // Load related products
    loadRelatedProducts(product.category.id);
}

// ── Load Related Products ──────────────  [HTTP UNCHANGED]
async function loadRelatedProducts(categoryId) {

    const response = await fetch(`http://localhost:8080/api/products/category/${categoryId}`);
    const products = await response.json();
    const container = document.getElementById('related-products');

    let count = 0;

    products.forEach((product, index) => {
        if (product.id == productId) return;
        if (count >= 4) return;
        count++;

        const wrap = document.createElement('div');
        wrap.className = 'col-md-3 col-sm-6 related-card-wrap';
        wrap.style.transitionDelay = `${index * 70}ms`;

        wrap.innerHTML = `
            <div class="related-card" onclick="window.location.href='product.html?id=${product.id}'">
                <div class="related-img-wrap">
                    <img src="http://localhost:8080/uploads/${product.imageUrl}"
                         alt="${product.name}"
                         loading="lazy">
                </div>
                <div class="related-card-body">
                    <h6>${product.name}</h6>
                    <div class="related-price">&#8377; ${product.price}</div>
                    <a href="product.html?id=${product.id}" class="btn-view">View Piece</a>
                </div>
            </div>`;

        container.appendChild(wrap);
    });

    requestAnimationFrame(() => observeRelated());
}

// ── Add to Cart ────────────────────────  [HTTP UNCHANGED]
async function addToCart() {

    // ── Auth check FIRST ──
    if (!sessionStorage.getItem('user_logged_in')) {
        showToast('Please sign in to add items to your bag', '&#128274;');
        setTimeout(() => window.location.href = 'signin.html', 1500);
        return;
    }

    const quantity = document.getElementById('quantity').value;
    const btn = document.querySelector('.btn-add-cart');

    // fetch product details first
    const productResponse = await fetch(`http://localhost:8080/api/products/id/${productId}`);
    const product = await productResponse.json();

    if (quantity > product.quantity) {
        showToast(`Only ${product.quantity} items available`, '&#9888;');
        return;
    }

    // add to cart
    await fetch(`http://localhost:8080/api/cart/add?userId=1&productId=${productId}&quantity=${quantity}`, {
        method: 'POST'
    });

    // Button feedback
    if (btn) {
        btn.classList.add('success');
        btn.querySelector('span').textContent = '\u2713 Added to Bag';
        setTimeout(() => {
            btn.classList.remove('success');
            btn.querySelector('span').textContent = 'Add to Bag';
        }, 2000);
    }

    showToast('Added to your bag', '&#128717;');
}

// ── Quantity Controls ──────────────────
function increaseQty() {
    const qty = document.getElementById('quantity');
    qty.value = parseInt(qty.value) + 1;
}

function decreaseQty() {
    const qty = document.getElementById('quantity');
    if (parseInt(qty.value) > 1) {
        qty.value = parseInt(qty.value) - 1;
    }
}

// ── Init ───────────────────────────────
loadProduct();







