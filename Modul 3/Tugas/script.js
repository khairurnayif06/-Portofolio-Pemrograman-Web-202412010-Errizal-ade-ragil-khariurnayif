function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("open");
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const sidebar = document.getElementById('sidebar');
                if (sidebar && sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                }
            }
        });
    });
}

function createToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    Object.assign(toast.style, {
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        padding: '14px 18px',
        background: 'rgba(17, 25, 36, 0.94)',
        color: '#fff',
        borderRadius: '12px',
        boxShadow: '0 16px 38px rgba(0,0,0,0.16)',
        zIndex: '2000',
        opacity: '0',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        transform: 'translateY(10px)',
        fontSize: '14px',
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2200);
}

function initProductButtons() {
    document.querySelectorAll('.product-content button').forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.closest('.product-card')?.querySelector('h3')?.textContent || 'Product';
            createToast(`${productName} details will be available soon.`);
        });
    });
}

function initScrollTopButton() {
    const button = document.createElement('button');
    button.textContent = '↑';
    Object.assign(button.style, {
        position: 'fixed',
        right: '24px',
        bottom: '88px',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: 'none',
        background: '#000',
        color: '#fff',
        cursor: 'pointer',
        opacity: '0',
        visibility: 'hidden',
        transition: 'opacity 0.25s ease, visibility 0.25s ease',
        zIndex: '2000',
    });
    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initProductButtons();
    initSectionHighlight();
    initScrollTopButton();
});
