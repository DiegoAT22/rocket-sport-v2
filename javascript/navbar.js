// ═══════════════════════════════════════════════════════════════════════════════
// NAVBAR.JS — Rocket Sport
// Reutilizable en todas las páginas. Un solo archivo, funciona en todas.
// ═══════════════════════════════════════════════════════════════════════════════

(function () {
    'use strict';

    // ─── Insertar el HTML del navbar dinámicamente ────────────────────────────
    function buildNavbarHTML() {
        const currentPage = window.location.pathname.split('/').pop() || 'inicio.html';

        const pages = [
            { file: 'inicio.html', label: 'Inicio' },
            { file: 'especificaciones.html', label: 'Especificaciones' },
            { file: 'colores.html', label: 'Colores de Pasto' },
            { file: 'galeria.html', label: 'Galería' },
            { file: 'servicios.html', label: 'Servicios' },
            { file: 'contacto.html', label: 'Contacto' },
        ];

        // Determinar ruta base relativa al archivo actual
        const isInHtml = window.location.pathname.includes('/html/');
        const basePath = isInHtml ? '' : 'html/';
        const imgBase = isInHtml ? '../imagenes/' : 'imagenes/';

        // Generar links del navbar
        const linksHTML = pages.map(p => {
            const isActive = currentPage === p.file;
            const cls = `rs-nav-link${isActive ? ' rs-nav-link--active' : ''}`;
            return `<li><a href="${basePath}${p.file}" class="${cls}">${p.label}</a></li>`;
        }).join('');

        // Generar links del drawer
        const drawerLinksHTML = pages.map(p => {
            const isActive = currentPage === p.file;
            const cls = `rs-drawer-link${isActive ? ' rs-drawer-link--active' : ''}`;
            return `<a href="${basePath}${p.file}" class="${cls}">${p.label}</a>`;
        }).join('');

        return `
<nav class="rs-navbar" id="rsNavbar" role="navigation" aria-label="Navegación principal">
    <a href="${basePath}inicio.html" class="rs-nav-logo" aria-label="Rocket Sport — Inicio">
        <img src="${imgBase}logo_bien_recortado.png" alt="Logo Rocket Sport">
    </a>

    <ul class="rs-nav-links" role="list">
        ${linksHTML}
    </ul>

    <a href="https://api.whatsapp.com/send?phone=5215642377562"
       target="_blank"
       rel="noopener noreferrer"
       class="rs-nav-cta"
       id="rsNavCta">
        Cotizar
    </a>

    <button class="rs-hamburger" id="rsHamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="rsDrawer">
        <span></span>
        <span></span>
        <span></span>
    </button>
</nav>

<!-- Backdrop del drawer -->
<div class="rs-drawer-backdrop" id="rsDrawerBackdrop" aria-hidden="true"></div>

<!-- Drawer lateral -->
<nav class="rs-drawer" id="rsDrawer" aria-label="Menú móvil">
    ${drawerLinksHTML}
    <a href="https://api.whatsapp.com/send?phone=5215642377562"
       target="_blank"
       rel="noopener noreferrer"
       class="rs-drawer-cta">
        Solicitar Cotización
    </a>
</nav>
`;
    }

    // ─── Inyectar navbar en el DOM ────────────────────────────────────────────
    function injectNavbar() {
        const container = document.createElement('div');
        container.innerHTML = buildNavbarHTML();
        // Insertar todos los nodos al comienzo del body
        while (container.firstChild) {
            document.body.insertBefore(container.firstChild, document.body.firstChild);
        }
    }

    // ─── Lógica de Scroll (clase is-scrolled) ─────────────────────────────────
    function initScrollBehavior() {
        const navbar = document.getElementById('rsNavbar');
        if (!navbar) return;

        let lastScrollY = window.scrollY;

        function updateNavbar() {
            const scrolled = window.scrollY > 30;
            navbar.classList.toggle('is-scrolled', scrolled);
            lastScrollY = window.scrollY;
        }

        // Throttle via requestAnimationFrame
        let rafPending = false;
        window.addEventListener('scroll', () => {
            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(() => {
                    updateNavbar();
                    rafPending = false;
                });
            }
        }, { passive: true });

        // Estado inicial
        updateNavbar();
    }

    // ─── Lógica del Hamburger + Drawer ────────────────────────────────────────
    function initDrawer() {
        const hamburger = document.getElementById('rsHamburger');
        const drawer = document.getElementById('rsDrawer');
        const backdrop = document.getElementById('rsDrawerBackdrop');

        if (!hamburger || !drawer || !backdrop) return;

        let isOpen = false;

        function openDrawer() {
            isOpen = true;
            hamburger.classList.add('is-open');
            hamburger.setAttribute('aria-expanded', 'true');
            drawer.classList.add('is-open');
            backdrop.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        function closeDrawer() {
            isOpen = false;
            hamburger.classList.remove('is-open');
            hamburger.setAttribute('aria-expanded', 'false');
            drawer.classList.remove('is-open');
            backdrop.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        hamburger.addEventListener('click', () => {
            isOpen ? closeDrawer() : openDrawer();
        });

        // Cerrar al hacer click en el backdrop
        backdrop.addEventListener('click', closeDrawer);

        // Cerrar con Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) closeDrawer();
        });

        // Cerrar al hacer click en un link del drawer (navegación)
        drawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeDrawer);
        });
    }

    // ─── Timeline Overlay Toggle (funciona en todas las páginas) ─────────────
    function initTimelineToggle() {
        const toggle = document.getElementById('timelineToggle');
        const overlay = document.getElementById('timelineOverlay');
        if (!toggle || !overlay) return;

        let collapsed = false;
        toggle.addEventListener('click', () => {
            collapsed = !collapsed;
            overlay.classList.toggle('is-collapsed', collapsed);
            toggle.textContent = collapsed ? '◀' : '▶';
        });
    }

    // ─── Inyectar Footer dinámicamente ─────────────────────────────────────────
    function buildFooterHTML() {
        return `
<footer class="rs-global-footer">
    <div class="rs-footer-content">
        <div class="rs-footer-links">
            <h4 class="rs-footer-title">Contacto</h4>
            <a href="tel:+525642377562" class="rs-footer-link">56 4237 7562</a>
            <a href="mailto:jpbm@rocketsport.mx" class="rs-footer-link">jpbm@rocketsport.mx</a>
            <a href="https://api.whatsapp.com/send?phone=5215642377562" target="_blank" rel="noopener noreferrer" class="rs-footer-link">WhatsApp</a>
            <a href="https://www.facebook.com/profile.php?id=61577158997200" target="_blank" rel="noopener noreferrer" class="rs-footer-link">Facebook Messenger</a>
        </div>
        <div class="rs-footer-location">
            <h4 class="rs-footer-title">Ubicación</h4>
            <p class="rs-footer-text">Av. Américas #568<br>Zapopan, Jalisco, México</p>
        </div>
    </div>
    <div class="rs-footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Rocket Sport. Todos los derechos reservados.</p>
    </div>
</footer>
`;
    }

    function injectFooter() {
        const container = document.createElement('div');
        container.innerHTML = buildFooterHTML();
        // Insertar al final del body
        while (container.firstChild) {
            document.body.appendChild(container.firstChild);
        }
    }

    // ─── Floating WhatsApp button ─────────────────────────────────────────────
    function injectFloatingWhatsApp() {
        const btn = document.createElement('a');
        btn.href = 'https://api.whatsapp.com/send?phone=5215642377562';
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
        btn.className = 'rs-float-wa';
        btn.setAttribute('aria-label', 'Contactar por WhatsApp');
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.528 5.857L.057 23.743a.5.5 0 0 0 .625.61l6.044-1.584A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.901 0-3.68-.538-5.19-1.472l-.37-.22-3.857 1.01 1.03-3.745-.24-.384A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>`;
        document.body.appendChild(btn);
    }

    // ─── Inicialización principal ─────────────────────────────────────────────
    function init() {
        injectNavbar();
        injectFooter();
        injectFloatingWhatsApp();
        initScrollBehavior();
        initDrawer();
        initTimelineToggle();
    }

    // ─── Ejecutar cuando el DOM esté listo ───────────────────────────────────
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
