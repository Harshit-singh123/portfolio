const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
    menu.classList.add("active");
    document.body.classList.add("no-scroll");
    menuToggle.style.display = "none";
});

const navLinks = menu.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});

document.addEventListener("click", (event) => {
    if (menu.classList.contains("active") &&
        !menu.contains(event.target) &&
        event.target !== menuToggle) {
        closeMenu();
    }
});

function closeMenu() {
    menu.classList.remove("active");
    document.body.classList.remove("no-scroll");
    menuToggle.style.display = "block";
}


const message = "Frontend Developer!";
let i = 0;

function typeWriter() {
    const textEl = document.getElementById("text");

    if (i < message.length) {
        textEl.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
    } else {
        setTimeout(() => {
            textEl.innerHTML = "";
            i = 0;
            typeWriter();
        }, 1000);
    }
}

typeWriter();
