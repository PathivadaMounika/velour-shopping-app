/* ─────────────────────────────────────────
   VELOUR Admin — Shared JS (sidebar + auth guard + toast)
   ───────────────────────────────────────── */

// ── Auth Guard ──────────────────────────
function authGuard() {
    if (!sessionStorage.getItem('admin_logged_in')) {
        window.location.href = 'admin-login.html';
    }
}

// ── Render Sidebar ──────────────────────
function renderSidebar(activePage) {
    const email = sessionStorage.getItem('admin_email') || 'admin@velour.com';
    const initials = email.charAt(0).toUpperCase();

    const navItems = [
        { href: 'admin-dashboard.html', key: 'dashboard', label: 'Dashboard',
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>` },
        { href: 'admin-products.html', key: 'products', label: 'Products',
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>` },
        { href: 'admin-orders.html', key: 'orders', label: 'Orders',
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>` },
        { href: 'admin-users.html', key: 'users', label: 'Users',
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>` },
    ];

    const navHTML = navItems.map(item => `
        <a href="${item.href}" class="nav-item ${activePage === item.key ? 'active' : ''}">
            ${item.icon}
            ${item.label}
        </a>
    `).join('');

    return `
        <div class="sidebar-brand">
            <a href="admin-dashboard.html" class="logo"><span>V</span>ELOUR</a>
            <span class="admin-badge">Admin Panel</span>
        </div>
        <nav class="sidebar-nav">
            <div class="nav-section-label">Main</div>
            ${navHTML}
        </nav>
        <div class="sidebar-footer">
            <div class="admin-user">
                <div class="admin-avatar">${initials}</div>
                <div>
                    <div class="admin-name">Administrator</div>
                    <div class="admin-role">${email}</div>
                </div>
            </div>
            <a href="admin-login.html" class="btn-logout" onclick="logout()">Sign Out</a>
        </div>
    `;
}

// ── Logout ──────────────────────────────
function logout() {
    sessionStorage.removeItem('admin_logged_in');
    sessionStorage.removeItem('admin_email');
    window.location.href = 'admin-login.html';
}

// ── Toast ────────────────────────────────
function showToast(message, type = 'default') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast-msg ${type}`;
    const icons = { success: '✓', error: '✕', default: '◆' };
    toast.innerHTML = `<span>${icons[type] || '◆'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('out');
        setTimeout(() => toast.remove(), 320);
    }, 2800);
}
