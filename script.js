/* =========================================
   BELLA TAVOLA - SHARED JAVASCRIPT
   Multipage architecture
========================================= */

/* 1. HEADER DINAMICO */
const header = document.getElementById("siteHeader");
function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 50);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* 2. SCROLL REVEAL */
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach(element => revealObserver.observe(element));
} else {
    revealElements.forEach(element => element.classList.add("visible"));
}

/* 3. 3D TILT CARDS */
const tiltCards = document.querySelectorAll(".tilt-card");
const canUseTilt = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
if (canUseTilt) {
    tiltCards.forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateY = ((x - centerX) / centerX) * 5;
            const rotateX = ((centerY - y) / centerY) * 5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
}

/* 4. FLOATING BOOKING BUTTON */
const floatingBooking = document.getElementById("floatingBooking");
function updateFloatingButton() {
    if (!floatingBooking) return;
    floatingBooking.classList.toggle("visible", window.scrollY > 450);
}
window.addEventListener("scroll", updateFloatingButton, { passive: true });
updateFloatingButton();

/* 5. FOOD GALLERY NAVIGATION */
const galleryTrack = document.getElementById("galleryTrack");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
function scrollGallery(direction) {
    if (!galleryTrack) return;
    const firstItem = galleryTrack.querySelector(".gallery-item");
    if (!firstItem) return;
    const itemWidth = firstItem.getBoundingClientRect().width;
    const styles = getComputedStyle(galleryTrack);
    const gap = parseFloat(styles.columnGap) || 0;
    galleryTrack.scrollBy({ left: direction * (itemWidth + gap), behavior: "smooth" });
}
if (galleryPrev) galleryPrev.addEventListener("click", () => scrollGallery(-1));
if (galleryNext) galleryNext.addEventListener("click", () => scrollGallery(1));

/* 6. BOOKING FORM VALIDATION - DEMO ONLY */
const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");
const dateInput = document.getElementById("date");
function getLocalDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}
if (dateInput) dateInput.min = getLocalDate();
function showMessage(text, type) {
    if (!message) return;
    message.textContent = text;
    message.className = type;
}
if (bookingForm) {
    bookingForm.addEventListener("submit", event => {
        event.preventDefault();
        showMessage("", "");
        const nameInput = bookingForm.querySelector("#name");
        const emailInput = bookingForm.querySelector("#email");
        const peopleInput = bookingForm.querySelector("#people");
        const dateField = bookingForm.querySelector("#date");
        const timeInput = bookingForm.querySelector("#time");
        if (!nameInput || !emailInput || !peopleInput || !dateField || !timeInput) {
            console.error("Booking form: uno o più campi non sono presenti.");
            showMessage("Errore nel modulo. Riprova più tardi.", "error");
            return;
        }
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const people = Number(peopleInput.value);
        const date = dateField.value;
        const time = timeInput.value;
        if (!name || !email || !people || !date || !time) {
            showMessage("Completa tutti i campi richiesti.", "error");
            return;
        }
        if (!bookingForm.reportValidity()) {
            showMessage("Controlla i dati inseriti.", "error");
            return;
        }
        if (!Number.isInteger(people) || people < 1 || people > 10) {
            showMessage("Il numero di persone deve essere compreso tra 1 e 10.", "error");
            return;
        }
        if (date < getLocalDate()) {
            showMessage("Seleziona una data valida.", "error");
            return;
        }
        showMessage("Simulazione completata: i dati non sono stati inviati né salvati. Bella Tavola è un progetto portfolio.", "success");
    });
}
console.info("Bella Tavola JavaScript initialized.");
