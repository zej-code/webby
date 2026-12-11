const aboutbtn = document.getElementById("aboutbtn");
const aboutPanel = document.getElementById("aboutPanel");

aboutbtn.addEventListener("click", function () {
    const isOpen = aboutPanel.classList.toggle("open");
    aboutbtn.setAttribute("aria-expanded", isOpen);
});
document.querySelectorAll("section").forEach(function (section) {
    section.querySelectorAll(":scope > *:not(.about-panel)").forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.transitionDelay = (i * 0.1) + "s";   // staggered
    });
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);          // animate once
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
});