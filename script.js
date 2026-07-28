/**
 * DecodeLabs Project 2: Responsive Web Layout
 * Interactivity: Hamburger Navigation Drawer & Real-Time Breakpoint Monitor
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const hamburgerBtn = document.getElementById('js-hamburger');
    const navMenu = document.getElementById('js-nav-menu');
    const viewportDisplay = document.getElementById('js-viewport-width');
    const breakpointDisplay = document.getElementById('js-active-breakpoint');

    // Breakpoint Elements
    const bpMobile = document.getElementById('bp-mobile');
    const bpTablet = document.getElementById('bp-tablet');
    const bpDesktop = document.getElementById('bp-desktop');
    const bpWide = document.getElementById('bp-wide');

    /**
     * 1. Hamburger Mobile Navigation Toggle
     */
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('is-open');
            hamburgerBtn.setAttribute('aria-expanded', isOpen);
        });

        // Close nav when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (!hamburgerBtn.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('is-open');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /**
     * 2. Real-Time Viewport & Active Breakpoint Monitor
     */
    function updateViewportInfo() {
        const width = window.innerWidth;
        if (viewportDisplay) {
            viewportDisplay.textContent = `${width}px`;
        }

        // Reset all BP active states
        [bpMobile, bpTablet, bpDesktop, bpWide].forEach(el => {
            if (el) el.classList.remove('active-bp');
        });

        let activeName = '';

        if (width < 480) {
            activeName = 'Mobile Core (<480px)';
            if (bpMobile) bpMobile.classList.add('active-bp');
        } else if (width < 768) {
            activeName = 'Tablet (480px - 767px)';
            if (bpTablet) bpTablet.classList.add('active-bp');
        } else if (width < 1024) {
            activeName = 'Desktop (768px - 1023px)';
            if (bpDesktop) bpDesktop.classList.add('active-bp');
        } else {
            activeName = 'Wide Screen (1024px+)';
            if (bpWide) bpWide.classList.add('active-bp');
        }

        if (breakpointDisplay) {
            breakpointDisplay.textContent = activeName;
        }
    }

    // Attach resize listener and initial call
    window.addEventListener('resize', updateViewportInfo);
    updateViewportInfo();
});
