/* ========================================
   Velocity Car Rentals - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNotificationBanner();
    initMobileNav();
    initSearchForm();
    initBookingModal();
    initContactForm();
    initFilters();
});

/* ----------------------------------------
   Notification Banner
   ---------------------------------------- */

function initNotificationBanner() {
    const banner = document.getElementById('notification-banner');
    const dismissBtn = document.getElementById('dismiss-banner');

    if (!banner || !dismissBtn) return;

    dismissBtn.addEventListener('click', () => {
        banner.classList.add('hidden');
        banner.setAttribute('aria-hidden', 'true');
    });
}

/* ----------------------------------------
   Mobile Navigation
   ---------------------------------------- */

function initMobileNav() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.header__nav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
        toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

/* ----------------------------------------
   Search Form with Autocomplete
   ---------------------------------------- */

const LOCATIONS = [
    'Houston Hobby Airport (HOU)',
    'Houston George Bush Intercontinental (IAH)',
    'Dallas/Fort Worth Airport (DFW)',
    'Austin-Bergstrom Airport (AUS)',
    'San Antonio Airport (SAT)',
    'Denver International Airport (DEN)',
    'Los Angeles Airport (LAX)',
    'Chicago O\'Hare Airport (ORD)',
    'Miami International Airport (MIA)',
    'New York JFK Airport (JFK)',
    'Downtown Houston',
    'Downtown Dallas',
    'Downtown Austin',
    'Downtown Denver',
    'Downtown Los Angeles',
];

function initSearchForm() {
    const form = document.getElementById('search-form');
    const input = document.getElementById('pickup-location');
    const suggestions = document.getElementById('location-suggestions');

    if (!form || !input || !suggestions) return;

    const today = new Date().toISOString().split('T')[0];
    const pickupDate = document.getElementById('pickup-date');
    const returnDate = document.getElementById('return-date');

    if (pickupDate) pickupDate.setAttribute('min', today);
    if (returnDate) returnDate.setAttribute('min', today);

    input.addEventListener('input', () => {
        const value = input.value.toLowerCase().trim();
        if (value.length < 2) {
            suggestions.classList.remove('active');
            suggestions.innerHTML = '';
            return;
        }

        const matches = LOCATIONS.filter(loc =>
            loc.toLowerCase().includes(value)
        );

        if (matches.length === 0) {
            suggestions.classList.remove('active');
            suggestions.innerHTML = '';
            return;
        }

        suggestions.innerHTML = matches
            .map(loc => `<div class="search-form__suggestion" role="option">${loc}</div>`)
            .join('');
        suggestions.classList.add('active');

        suggestions.querySelectorAll('.search-form__suggestion').forEach(item => {
            item.addEventListener('click', () => {
                input.value = item.textContent;
                suggestions.classList.remove('active');
                suggestions.innerHTML = '';
            });
        });
    });

    input.addEventListener('blur', () => {
        setTimeout(() => {
            suggestions.classList.remove('active');
        }, 200);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const location = input.value;
        const pickup = pickupDate ? pickupDate.value : '';
        const returnD = returnDate ? returnDate.value : '';

        if (!location || !pickup || !returnD) {
            return;
        }

        if (new Date(returnD) <= new Date(pickup)) {
            alert('Return date must be after pick-up date.');
            return;
        }

        window.location.href = 'vehicles.html';
    });
}

/* ----------------------------------------
   Booking Modal
   ---------------------------------------- */

function initBookingModal() {
    const modal = document.getElementById('booking-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    const overlay = document.getElementById('modal-overlay');

    if (!modal) return;

    const reserveButtons = document.querySelectorAll('[data-vehicle]');
    reserveButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const vehicle = btn.dataset.vehicle;
            const price = btn.dataset.price;

            modalBody.innerHTML = `
                <p><strong>Vehicle:</strong> ${vehicle}</p>
                <p><strong>Daily Rate:</strong> $${price}/day</p>
                <p><strong>Location:</strong> Houston Hobby Airport (HOU)</p>
                <p style="margin-top: 12px; color: var(--color-text-light); font-size: 13px;">
                    A confirmation email will be sent to your registered address.
                </p>
            `;

            modal.removeAttribute('hidden');
            closeBtn.focus();
        });
    });

    function closeModal() {
        modal.setAttribute('hidden', '');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);

    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            modalBody.innerHTML = `
                <div style="text-align: center; padding: 20px 0;">
                    <span style="font-size: 48px;">&#10004;</span>
                    <h3 style="margin-top: 12px;">Booking Confirmed!</h3>
                    <p style="color: var(--color-text-light); margin-top: 8px;">
                        Confirmation #VCR-${Math.floor(Math.random() * 90000) + 10000}
                    </p>
                </div>
            `;
            confirmBtn.style.display = 'none';
            cancelBtn.textContent = 'Close';
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
            closeModal();
        }
    });
}

/* ----------------------------------------
   Contact Form Validation
   ---------------------------------------- */

function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const name = form.querySelector('#contact-name');
        const email = form.querySelector('#contact-email');
        const subject = form.querySelector('#contact-subject');
        const message = form.querySelector('#contact-message');

        clearErrors();

        if (!name.value.trim()) {
            showError(name, 'name-error', 'Full name is required');
            isValid = false;
        }

        if (!email.value.trim()) {
            showError(email, 'email-error', 'Email address is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError(email, 'email-error', 'Please enter a valid email address');
            isValid = false;
        }

        if (!subject.value) {
            showError(subject, 'subject-error', 'Please select a subject');
            isValid = false;
        }

        if (!message.value.trim()) {
            showError(message, 'message-error', 'Message is required');
            isValid = false;
        }

        if (isValid) {
            form.style.display = 'none';
            successMsg.removeAttribute('hidden');
        }
    });

    function showError(input, errorId, message) {
        input.classList.add('error');
        const errorEl = document.getElementById(errorId);
        if (errorEl) errorEl.textContent = message;
    }

    function clearErrors() {
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.contact-form__error').forEach(el => el.textContent = '');
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

/* ----------------------------------------
   Vehicle Filters
   ---------------------------------------- */

function initFilters() {
    const filterForm = document.getElementById('filter-form');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const grid = document.getElementById('vehicle-grid');
    const countEl = document.getElementById('results-count');

    if (!filterForm) return;

    if (priceRange && priceValue) {
        priceRange.addEventListener('input', () => {
            priceValue.textContent = `$${priceRange.value}`;
        });
    }

    filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        applyFilters();
    });

    filterForm.addEventListener('reset', () => {
        setTimeout(() => {
            if (priceValue) priceValue.textContent = '$150';
            if (grid) {
                grid.querySelectorAll('.vehicle-card').forEach(card => {
                    card.style.display = '';
                });
            }
            if (countEl) countEl.textContent = `Showing ${grid.children.length} vehicles`;
        }, 0);
    });

    function applyFilters() {
        if (!grid) return;

        const checked = [...filterForm.querySelectorAll('input[name="type"]:checked')]
            .map(cb => cb.value);
        const maxPrice = priceRange ? parseInt(priceRange.value) : 150;

        let visible = 0;
        grid.querySelectorAll('.vehicle-card').forEach(card => {
            const category = card.dataset.category;
            const price = parseInt(card.dataset.price);

            const matchesType = checked.length === 0 || checked.includes(category);
            const matchesPrice = price <= maxPrice;

            if (matchesType && matchesPrice) {
                card.style.display = '';
                visible++;
            } else {
                card.style.display = 'none';
            }
        });

        if (countEl) countEl.textContent = `Showing ${visible} vehicle${visible !== 1 ? 's' : ''}`;
    }
}
