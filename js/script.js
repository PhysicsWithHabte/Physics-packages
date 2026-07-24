/* ===================================
   Physics With Habte
   Main JavaScript File
   =================================== */


/* ---------- Mobile Navigation ---------- */

const menuButton = document.querySelector(".menu-button");
const navMenu = document.querySelector("nav ul");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

}


/* ---------- Current Year Footer ---------- */

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ---------- Smooth Scrolling ---------- */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event){

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* ---------- Welcome Message ---------- */

window.addEventListener("load", () => {

    console.log(
        "Welcome to Physics With Habte 🚀"
    );

    console.log(
        "Making Physics Simple, Practical, and Accessible."
    );

});


/* ---------- Card Animation ---------- */

const cards = document.querySelectorAll(".card");


const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add(
                    "show"
                );

            }

        });

    },
    {
        threshold:0.2
    }
);


cards.forEach(card => {

    observer.observe(card);

});


/* ---------- Dark Mode Preparation ---------- */

const darkModeButton =
document.querySelector("#dark-mode");


if(darkModeButton){

    darkModeButton.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "dark-mode"
            );

        }
    );

}
