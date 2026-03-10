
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

// ── Load Cart Summary ──────────────────
async function loadOrderSummary() {
    try {
        const response = await fetch(`http://localhost:8080/api/cart/${userId}`);
        const items = await response.json();
        const container = document.getElementById('order-items');

        if (!items || items.length === 0) {
            container.innerHTML = '<div style="text-align:center;padding:20px 0;color:var(--light);font-size:12px;">Your bag is empty.</div>';
            updateSummary(0);
            document.getElementById('place-order-btn').disabled = true;
            return;
        }

        container.innerHTML = '';
        let grandTotal = 0;

        items.forEach(item => {
            const total = item.quantity * item.product.price;
            grandTotal += total;
            const div = document.createElement('div');
            div.className = 'order-item';
            div.innerHTML = `
                <img class="item-img"
                     src="http://localhost:8080/uploads/${item.product.imageUrl}"
                     alt="${item.product.name}" loading="lazy">
                <div class="item-details">
                    <div class="item-name">${item.product.name}</div>
                    <div class="item-meta">Fashion</div>
                    <span class="item-qty-badge">Qty: ${item.quantity}</span>
                </div>
                <div class="item-price">&#8377;${total.toLocaleString('en-IN')}</div>
            `;
            container.appendChild(div);
        });

        updateSummary(grandTotal);
    } catch (err) {
        document.getElementById('order-items').innerHTML =
            '<div style="color:var(--error);font-size:12px;padding:12px 0;">Could not load items.</div>';
    }
}

// ── Update Summary ─────────────────────
function updateSummary(grandTotal) {
    const shipping = grandTotal >= 1499 ? 0 : 99;
    const tax      = Math.round(grandTotal * 0.05);
    const total    = grandTotal + shipping + tax;
    document.getElementById('subtotal-val').textContent = '₹' + grandTotal.toLocaleString('en-IN');
    document.getElementById('tax-val').textContent      = '₹' + tax.toLocaleString('en-IN');
    document.getElementById('shipping-val').textContent = shipping === 0 ? 'FREE' : '₹' + shipping;
    document.getElementById('grand-total').textContent  = '₹' + total.toLocaleString('en-IN');
}

// ── Payment Selection ──────────────────
function selectPayment(el) {
    document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    el.querySelector('input[type="radio"]').checked = true;
    document.getElementById('card-fields').classList.toggle('show', el.dataset.method === 'card');
}

// ── Card Formatting ────────────────────
function formatCard(input) {
    let val = input.value.replace(/\D/g, '').substring(0, 16);
    input.value = val.replace(/(.{4})/g, '$1 ').trim();
}
function formatExpiry(input) {
    let val = input.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) val = val.substring(0,2) + ' / ' + val.substring(2);
    input.value = val;
}

// ── Validation ─────────────────────────
function validate() {
    let valid = true;
    const fields = [
        { id: 'firstName', check: v => v.trim().length > 0 },
        { id: 'lastName',  check: v => v.trim().length > 0 },
        { id: 'email',     check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
        { id: 'phone',     check: v => /^[\d\s\+\-]{10,14}$/.test(v.trim()) },
        { id: 'address1',  check: v => v.trim().length > 0 },
        { id: 'city',      check: v => v.trim().length > 0 },
        { id: 'state',     check: v => v !== '' },
        { id: 'pincode',   check: v => /^\d{6}$/.test(v.trim()) },
    ];
    fields.forEach(({ id, check }) => {
        const el  = document.getElementById(id);
        const err = document.getElementById('err-' + id);
        const ok  = check(el.value);
        el.classList.toggle('error', !ok);
        if (err) err.classList.toggle('show', !ok);
        if (!ok) valid = false;
    });
    return valid;
}

// ── Promo ──────────────────────────────
function applyPromo() {
    const code = document.getElementById('promo-code').value.trim().toUpperCase();
    if (code === 'VELOUR10')    showToast('Promo applied! 10% discount', '🎉');
    else if (code === '')       showToast('Please enter a promo code', '⚠️');
    else                        showToast('Invalid promo code', '❌');
}

// ── Place Order ────────────────────────
async function placeOrder() {
    if (!validate()) {
        showToast('Please fill in all required fields', '⚠️');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const btn     = document.getElementById('place-order-btn');
    const spinner = document.getElementById('btn-spinner');
    const btnText = document.getElementById('btn-text');

    btn.disabled = true;
    spinner.classList.add('show');
    btnText.textContent = 'Placing Order…';

    try {
        const response = await fetch('http://localhost:8080/api/orders/1', { method: 'POST' });

        if (response.ok) {
            const orderId = 'VL-' + Math.floor(100000 + Math.random() * 900000);
            document.getElementById('success-order-id').textContent = 'Order ' + orderId;
            document.getElementById('success-overlay').classList.add('show');
        } else {
            const error = await response.text();
            showToast(error || 'Something went wrong. Please try again.', '⚠️');
            btn.disabled = false;
            spinner.classList.remove('show');
            btnText.textContent = 'Place Order';
        }
    } catch (err) {
        showToast('Network error. Please try again.', '⚠️');
        btn.disabled = false;
        spinner.classList.remove('show');
        btnText.textContent = 'Place Order';
    }
}

// ── Init ───────────────────────────────
loadOrderSummary();


