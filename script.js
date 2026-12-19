
// MOBILE NAVIGATION

const menu = document.getElementById("menu");

const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting Jasna AV!");

    contactForm.reset();

});


// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {

    anchor.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
