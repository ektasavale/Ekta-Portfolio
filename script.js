// Highlight the nav link of the section currently in view
var scrollSpy = new bootstrap.ScrollSpy(document.body, {
    target: '#navbarNav',
    offset: 90
});

// Section offsets are cached, so recompute them when the layout changes
window.addEventListener('load', function () {
    scrollSpy.refresh();
});

var resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
        scrollSpy.refresh();
    }, 150);
});

// Close the mobile navbar after a nav link is clicked
document.querySelectorAll('#navbarNav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
        var menu = document.getElementById('navbarNav');
        if (menu.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// Contact form validation
var form = document.getElementById('contactForm');
var success = document.getElementById('formSuccess');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        success.classList.add('d-none');
        return;
    }

    form.classList.remove('was-validated');
    form.reset();
    success.classList.remove('d-none');
});
