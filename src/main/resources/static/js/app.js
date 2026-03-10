/* ─────────────────────────────────────────
   VELOUR Luxury Fashion — app.js
   All API calls are UNCHANGED.
   ───────────────────────────────────────── */

// ═══════════════════════════════════════
// BANNER CAROUSEL (4 slides)
// ═══════════════════════════════════════

const TOTAL_SLIDES = 4;
let currentSlide = 0;
let autoplayTimer = null;

const SLIDE_LABELS = ['01 / 04', '02 / 04', '03 / 04', '04 / 04'];

function goToSlide(index) {
    currentSlide = ((index % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;

    const track = document.getElementById('bannerTrack');
    if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Scrollbar thumb
    const thumb = document.getElementById('bannerThumb');
    if (thumb) thumb.style.left = `${(currentSlide / TOTAL_SLIDES) * 100}%`;

    // Counter
    const counter = document.getElementById('slideCounter');
    if (counter) counter.textContent = SLIDE_LABELS[currentSlide];

    // Dots
    document.querySelectorAll('.dot').forEach((d, i) =>
        d.classList.toggle('active', i === currentSlide)
    );

    // Active slide (for Ken Burns zoom)
    document.querySelectorAll('.banner-slide').forEach((s, i) =>
        s.classList.toggle('active', i === currentSlide)
    );

    resetAutoplay();
}

function shiftSlide(dir) {
    goToSlide(currentSlide + dir);
}

function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function initScrollbarClick() {
    const track = document.getElementById('bannerScrollTrack');
    if (!track) return;
    track.addEventListener('click', (e) => {
        const rect = track.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / rect.width;
        goToSlide(Math.min(Math.floor(ratio * TOTAL_SLIDES), TOTAL_SLIDES - 1));
    });
}

function initSwipe() {
    const wrap = document.querySelector('.banner-carousel-wrap');
    if (!wrap) return;
    let startX = 0;
    wrap.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener('touchend', e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) shiftSlide(diff > 0 ? 1 : -1);
    }, { passive: true });
}

// ═══════════════════════════════════════
// SCROLL TO TOP
// ═══════════════════════════════════════

window.addEventListener('scroll', () => {
    const btn = document.getElementById('scroll-top');
    if (btn) btn.classList.toggle('show', window.scrollY > 300);
});

document.getElementById('scroll-top').addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
);

// ═══════════════════════════════════════
// TOAST
// ═══════════════════════════════════════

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

// ═══════════════════════════════════════
// CARD REVEAL (IntersectionObserver)
// ═══════════════════════════════════════

function observeCards() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.product-card-wrap').forEach(el => io.observe(el));
}

function updateCount(n) {
    const el = document.getElementById('product-count');
    if (el) el.textContent = n > 0 ? `${n} piece${n !== 1 ? 's' : ''}` : '';
}

// ═══════════════════════════════════════
// DISPLAY PRODUCTS
// ═══════════════════════════════════════

function displayProducts(products) {
    const container = document.getElementById('product-list');
    container.innerHTML = '';

    if (!products || products.length === 0) {
        container.innerHTML = `
            <div class="col-12 empty-state">
                <div class="icon">&#128269;</div>
                <h3>No pieces found</h3>
                <p>Try a different search or browse another category.</p>
            </div>`;
        updateCount(0);
        return;
    }

    updateCount(products.length);

    products.forEach((product, index) => {
        const wrap = document.createElement('div');
        wrap.className = 'col-md-4 col-sm-6 product-card-wrap';
        wrap.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;

        wrap.innerHTML = `
            <div class="product-card" onclick="openProduct(${product.id})">
                <div class="card-img-wrap">
                    <img src="http://localhost:8080/uploads/${product.imageUrl}"
                         alt="${product.name}"
                         loading="lazy">
                    <button class="card-img-overlay-btn"
                        onclick="event.stopPropagation(); addToCart(${product.id}, this)">
                        Add to Bag
                    </button>
                </div>
                <div class="card-body-inner">
                    <h5>${product.name}</h5>
                    <p class="desc">${product.description}</p>
                    <div class="card-footer-row">
                        <div class="price">&#8377; ${product.price}</div>
                    </div>
                </div>
            </div>`;

        container.appendChild(wrap);
    });

    requestAnimationFrame(() => observeCards());
}

// ═══════════════════════════════════════
// HTTP CALLS — ALL UNCHANGED
// ═══════════════════════════════════════

async function loadProducts() {
    const response = await fetch("http://localhost:8080/api/products");
    const products = await response.json();
    displayProducts(products);
}

function addToCart(productId, btn) {
	
	// ── Check if user is logged in ──
	   if (!sessionStorage.getItem('user_logged_in')) {
	       showToast('Please sign in to add items to your bag', '🔒');
	       setTimeout(() => window.location.href = 'signin.html', 1500);
	       return;
	   } 
	   
    fetch(`http://localhost:8080/api/cart/add?userId=1&productId=${productId}&quantity=1`, {
        method: "POST"
    });

    if (btn) {
        btn.classList.add('added');
        const original = btn.textContent;
        btn.textContent = '\u2713 Added';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.textContent = original;
        }, 1500);
    }

    const badge = document.getElementById('cart-count');
    if (badge) {
        const cur = parseInt(badge.textContent) || 0;
        badge.textContent = cur + 1;
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
    }

    showToast('Added to your bag', '&#128717;');
}

async function loadCartCount() {
    const response = await fetch("http://localhost:8080/api/cart/1");
    const items = await response.json();
    document.getElementById("cart-count").innerText = items.length;
}

async function loadCategories() {
    const response = await fetch("http://localhost:8080/api/categories");
    const categories = await response.json();
    const container = document.getElementById("category-list");

    categories.forEach(category => {
        const btn = document.createElement("button");
        btn.className = "cat-btn";
        btn.innerText = category.name;
        btn.onclick = () => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCategory(category.id);
        };
        container.appendChild(btn);
    });
}

async function filterCategory(categoryId) {
    if (categoryId === 'All') {
        document.querySelectorAll('.cat-btn').forEach((b, i) =>
            b.classList.toggle('active', i === 0)
        );
    }

    let url = "http://localhost:8080/api/products";
    if (categoryId !== 'All') url += "/category/" + categoryId;

    const response = await fetch(url);
    const products = await response.json();
    displayProducts(products);
}

async function searchProducts(event) {
    event.preventDefault();
    const keyword = document.getElementById("search-input").value;
    const response = await fetch(`http://localhost:8080/api/products/search?keyword=${keyword}`);
    const products = await response.json();
    displayProducts(products);
}

function openProduct(productId) {
    window.location.href = "product.html?id=" + productId;
}

// ═══════════════════════════════════════
// INIT
// ═══════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    initScrollbarClick();
    initSwipe();
    resetAutoplay();
});

loadCategories();
loadCartCount();
loadProducts();

