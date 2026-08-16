// ================= NAVBAR =================

// Close the mobile navbar after clicking a link

let navLinks = document.querySelectorAll(".nav-link");
let navbar = document.querySelector(".navbar-collapse");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbar.classList.contains("show")) {
            navbar.classList.remove("show");
        }

    });

});


// ================= CURRENT YEAR =================
let year = new Date().getFullYear();

document.querySelector("footer p:last-child").innerHTML =
    "© " + year + " Ekta Savale";