let navbar = document.getElementById("navbar");
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".nav-item");

/* Navbar color change on scroll */

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    /* Active section highlight */

    let current = "";

    sections.forEach(section => {
        let sectionTop = section.offsetTop - 60;
        let sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

});