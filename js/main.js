
/* =========================
   RESPONSIVE HAMBURGER MENU
========================= */

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {

    toggle.addEventListener('click', () => {

        const open = nav.classList.toggle('show');

        toggle.setAttribute(
            'aria-expanded',
            String(open)
        );

        toggle.innerHTML = open ? '&times;' : '&#9776;';

    });

    nav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            nav.classList.remove('show');

            toggle.setAttribute(
                'aria-expanded',
                'false'
            );

            toggle.innerHTML = '&#9776;';

        });

    });

}


/* =========================
   FAQ ACCORDION
========================= */

document.querySelectorAll('.faq-question')
.forEach(button => {

    button.addEventListener('click', () => {

        const item = button.closest('.faq-item');

        item.classList.toggle('open');

        button.setAttribute(
            'aria-expanded',
            String(item.classList.contains('open'))
        );

    });

});


/* =========================
   CONTACT FORM
========================= */

document.querySelectorAll('.contact-form')
.forEach(form => {

    form.addEventListener('submit', event => {

        event.preventDefault();

        const message = form.querySelector('.form-message');

        if (!form.reportValidity()) {
            return;
        }

        message.textContent =
            'Thank you! Your message has been received in this demo. Connect this form to your email or backend to receive submissions.';

        form.reset();

    });

});


/* =========================
   AUTOMATIC COPYRIGHT YEAR
========================= */

document.querySelectorAll('[data-year]')
.forEach(element => {

    element.textContent = new Date().getFullYear();

});
