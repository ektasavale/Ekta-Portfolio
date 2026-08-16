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
