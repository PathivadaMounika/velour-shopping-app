// ── Auth Guard ──
if (!sessionStorage.getItem('user_logged_in')) {
    window.location.href = 'signin.html';
}

const userId = 1;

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

// ── Update summary panel ───────────────
function updateSummary(grandTotal) {
    const shipping = grandTotal >= 1499 ? 0 : 99;
    const tax      = Math.round(grandTotal * 0.05);
    const total    = grandTotal + shipping + tax;

    document.getElementById('subtotal-val').textContent  = '₹' + grandTotal.toLocaleString('en-IN');
    document.getElementById('tax-val').textContent       = '₹' + tax.toLocaleString('en-IN');
    document.getElementById('shipping-val').textContent  = shipping === 0 ? 'FREE' : '₹' + shipping;
    document.getElementById('grand-total').textContent   = '₹' + total.toLocaleString('en-IN');
}

// ── Load Cart ──────────────────────────  [HTTP UNCHANGED]
async function loadCart() {

    const response = await fetch(`http://localhost:8080/api/cart/${userId}`);
    const items    = await response.json();

    const container = document.getElementById('cart-items');
    container.innerHTML = ''; // clear skeleton

    // Empty state
    if (!items || items.length === 0) {
        document.getElementById('empty-cart').classList.add('show');
        document.getElementById('cart-content').style.removeProperty('display');
        document.getElementById('cart-content').style.display = 'none';
        document.getElementById('item-count-label').textContent = '0 items';
        updateSummary(0);
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) checkoutBtn.disabled = true;
        return;
    }

    // Show cart content
    document.getElementById('cart-content').style.removeProperty('display');
    document.getElementById('cart-content').classList.add('row', 'g-5');
    document.getElementById('item-count-label').textContent =
        `${items.length} item${items.length !== 1 ? 's' : ''} in your bag`;

    let grandTotal = 0;

    items.forEach((item, index) => {
        const total = item.quantity * item.product.price;
        grandTotal += total;

        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 80}ms`;

        row.innerHTML = `
            <td>
                <div class="product-cell">
                    <div class="cart-img-wrap">
                        <img src="http://localhost:8080/uploads/${item.product.imageUrl}"
                             alt="${item.product.name}"
                             loading="lazy">
                    </div>
                    <div class="product-info">
                        <div class="product-name">${item.product.name}</div>
                        <div class="product-meta">Fashion</div>
                    </div>
                </div>
            </td>

            <td class="price-cell">&#8377;${item.product.price.toLocaleString('en-IN')}</td>

            <td class="qty-cell">
                <div class="qty-control">
                    <button class="qty-btn" onclick="decreaseQty(${item.id})">&#8722;</button>
                    <div class="qty-display" id="qty-${item.id}">${item.quantity}</div>
                    <button class="qty-btn" onclick="increaseQty(${item.id}, ${item.product.id})">&#43;</button>
                </div>
            </td>

            <td class="total-cell" id="total-${item.id}">&#8377;${total.toLocaleString('en-IN')}</td>

            <td>
                <button class="btn-remove" onclick="removeItem(${item.id})" title="Remove">&#10005;</button>
            </td>`;

        container.appendChild(row);
    });

    updateSummary(grandTotal);
}

// ── Checkout ───────────────────────────  [HTTP UNCHANGED]
function checkout() {
    window.location.href = 'checkout.html';
}

// ── Remove Item ────────────────────────  [HTTP UNCHANGED]
async function removeItem(cartItemId) {
    const row = document.querySelector(`#qty-${cartItemId}`)?.closest('tr');
    if (row) {
        row.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        row.style.opacity = '0';
        row.style.transform = 'translateX(20px)';
        await new Promise(r => setTimeout(r, 300));
    }

    await fetch(`http://localhost:8080/api/cart/${cartItemId}`, { method: 'DELETE' });

    showToast('Item removed from bag', '&#128717;');
    setTimeout(() => location.reload(), 600);
}

// ── Increase Quantity ──────────────────  [HTTP UNCHANGED]
async function increaseQty(cartItemId, productId) {

    const qtyEl   = document.getElementById(`qty-${cartItemId}`);
    let quantity  = parseInt(qtyEl.innerText);

    // get product stock
    const response = await fetch(`http://localhost:8080/api/products/id/${productId}`);
    const product  = await response.json();

    if (quantity >= product.quantity) {
        showToast(`Only ${product.quantity} items available`, '&#9888;');
        return;
    }

    quantity++;
    qtyEl.innerText = quantity;
    refreshRowTotal(cartItemId, quantity);

    // update cart
    await fetch(`http://localhost:8080/api/cart/update/${cartItemId}?quantity=${quantity}`, { method: 'PUT' });
}

// ── Decrease Quantity ──────────────────  [HTTP UNCHANGED]
async function decreaseQty(cartItemId) {

    const qtyEl  = document.getElementById(`qty-${cartItemId}`);
    let quantity = parseInt(qtyEl.innerText);

    if (quantity <= 1) return;

    quantity--;
    qtyEl.innerText = quantity;
    refreshRowTotal(cartItemId, quantity);

    await fetch(`http://localhost:8080/api/cart/update/${cartItemId}?quantity=${quantity}`, { method: 'PUT' });
}

// ── Refresh inline row total & summary ─
function refreshRowTotal(cartItemId, newQty) {
    // Find price from price cell (same row)
    const row      = document.getElementById(`qty-${cartItemId}`)?.closest('tr');
    const priceEl  = row?.querySelector('.price-cell');
    if (!priceEl) return;

    const priceStr = priceEl.textContent.replace('₹', '').replace(/,/g, '').trim();
    const price    = parseFloat(priceStr);
    const newTotal = price * newQty;

    const totalEl = document.getElementById(`total-${cartItemId}`);
    if (totalEl) totalEl.textContent = '₹' + newTotal.toLocaleString('en-IN');

    // Recalculate grand total from all rows
    let grandTotal = 0;
    document.querySelectorAll('[id^="total-"]').forEach(el => {
        const val = parseFloat(el.textContent.replace('₹', '').replace(/,/g, ''));
        if (!isNaN(val)) grandTotal += val;
    });
    updateSummary(grandTotal);
}

// ── Init ───────────────────────────────
loadCart();






