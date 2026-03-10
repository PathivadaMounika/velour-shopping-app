if (!sessionStorage.getItem('user_logged_in')) {
    window.location.href = 'signin.html';
}
const userId = 1;

// ── Status helpers ─────────────────────
const STATUS_MAP = {
    placed:    { cls: 'status-placed',    label: 'Order Placed',  step: 0 },
    confirmed: { cls: 'status-confirmed', label: 'Confirmed',     step: 1 },
    shipped:   { cls: 'status-shipped',   label: 'Shipped',       step: 2 },
    delivered: { cls: 'status-delivered', label: 'Delivered',     step: 3 },
    cancelled: { cls: 'status-cancelled', label: 'Cancelled',     step: -1 },
};

const STEPS = ['Placed', 'Confirmed', 'Shipped', 'Delivered'];

function getStatusInfo(raw) {
    const key = (raw || '').toLowerCase().trim();
    return STATUS_MAP[key] || { cls: 'status-default', label: raw || 'Processing', step: 0 };
}

function buildProgressBar(stepIndex) {
    if (stepIndex < 0) return ''; // cancelled — no progress bar
    return `
        <div class="order-progress">
            <div class="progress-track">
                ${STEPS.map((label, i) => {
                    const isDone   = i < stepIndex;
                    const isActive = i === stepIndex;
                    const cls = isDone ? 'done' : (isActive ? 'active' : '');
                    const icon = isDone ? '&#10003;' : (i + 1);
                    return `
                        <div class="progress-step ${cls}">
                            <div class="step-dot">${isDone ? '&#10003;' : ''}</div>
                            <div class="step-label">${label}</div>
                        </div>`;
                }).join('')}
            </div>
        </div>`;
}

// ── Format date ────────────────────────
function formatDate(dateStr) {
    if (!dateStr) return '&#8212;';
    try {
        return new Date(dateStr).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric'
        });
    } catch { return dateStr; }
}

// ── Load Orders ────────────────────────  [HTTP UNCHANGED]
async function loadOrders() {

    const response = await fetch(`http://localhost:8080/api/orders/user/${userId}`);
    const orders   = await response.json();

    // Remove skeletons
    const skelWrap = document.getElementById('skeleton-wrap');
    if (skelWrap) skelWrap.remove();

    const container = document.getElementById('order-list');

    // Empty state
    if (!orders || orders.length === 0) {
        document.getElementById('empty-orders').classList.add('show');
        document.getElementById('order-count-label').textContent = '0 orders';
        return;
    }

    // Stats
    let totalSpent    = 0;
    let deliveredCnt  = 0;
    let pendingCnt    = 0;

    orders.forEach(o => {
        totalSpent += (o.totalAmount || 0);
        const key = (o.status || '').toLowerCase();
        if (key === 'delivered') deliveredCnt++;
        else if (key !== 'cancelled') pendingCnt++;
    });

    document.getElementById('order-count-label').textContent =
        `${orders.length} order${orders.length !== 1 ? 's' : ''} placed`;

    const statsRow = document.getElementById('stats-row');
    if (statsRow) {
        statsRow.style.display = 'flex';
        document.getElementById('stat-total').textContent     = orders.length;
        document.getElementById('stat-spent').textContent     = '&#8377;' + totalSpent.toLocaleString('en-IN');
        document.getElementById('stat-spent').innerHTML       = '&#8377;' + totalSpent.toLocaleString('en-IN');
        document.getElementById('stat-delivered').textContent = deliveredCnt;
        document.getElementById('stat-pending').textContent   = pendingCnt;
    }

    // Render order cards
    orders.forEach((order, index) => {
        const info     = getStatusInfo(order.status);
        const progress = buildProgressBar(info.step);
        const date     = formatDate(order.createdAt || order.date || null);

        const card = document.createElement('div');
        card.className = 'order-card';
        card.style.animationDelay = `${index * 80}ms`;

        card.innerHTML = `
            <div class="order-card-accent"></div>
            <div class="order-card-body">

                <div class="order-header">
                    <div class="order-id-wrap">
                        <span class="order-id-label">Order</span>
                        <span class="order-id-val">#${order.id}</span>
                    </div>
                    <span class="status-badge ${info.cls}">
                        <span class="status-dot"></span>
                        ${info.label}
                    </span>
                </div>

                <div class="order-details">
                    <div class="order-meta">
                        <div class="detail-block">
                            <span class="detail-label">Order Date</span>
                            <span class="detail-val">${date}</span>
                        </div>
                        <div class="detail-block">
                            <span class="detail-label">Items</span>
                            <span class="detail-val">${order.items ? order.items.length : '&#8212;'}</span>
                        </div>
                    </div>
                    <div class="detail-block" style="text-align:right;">
                        <span class="detail-label">Order Total</span>
                        <span class="detail-val amount">&#8377;${(order.totalAmount || 0).toLocaleString('en-IN')}</span>
                    </div>
                </div>

                ${progress}

            </div>`;

        container.appendChild(card);
    });
}

// ── Init ───────────────────────────────
loadOrders();
