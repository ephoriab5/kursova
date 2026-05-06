// Елементи модального вікна
const modal = document.getElementById("authModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDescription");
const submitBtn = document.getElementById("submitBtn");
const passwordField = document.getElementById("mainPassword");

// Кнопки
const loginBtn = document.querySelector(".login");
const navGetStartedBtn = document.querySelector(".btn-outline");
const heroTourBtn = document.querySelector(".btn-main");

// --- ЛОГІКА МОДАЛЬНИХ ВІКОН ---
function resetForm() {
    const allInputs = document.querySelectorAll("#authForm input");
    allInputs.forEach(input => {
        input.style.display = "none";
        input.required = false;
    });
    if (modalDesc) modalDesc.style.display = "none";
}

function openModal(type) {
    resetForm();
    
    if (type === "tour") {
        modalTitle.innerText = "Book a Tour";
        modalDesc.innerText = "Want to go on a tour? Fill in your details and we will call you.";
        modalDesc.style.display = "block";
        submitBtn.innerText = "Call Me Back";
        showField("firstName", true);
        showField("userPhone", true);
        
    } else if (type === "register") {
        modalTitle.innerText = "Create Account";
        submitBtn.innerText = "Get Started";
        showField("firstName", true);
        showField("lastName", true);
        showField("userEmail", true);
        showField("mainPassword", true);
        if (passwordField) passwordField.placeholder = "Create Password";
        
    } else {
        modalTitle.innerText = "Log In";
        submitBtn.innerText = "Sign In";
        showField("userEmail", true);
        showField("mainPassword", true);
        if (passwordField) passwordField.placeholder = "Password";
    }
    
    modal.style.display = "block";
}

function showField(id, isRequired) {
    const el = document.getElementById(id);
    if (el) {
        el.style.display = "block";
        el.required = isRequired;
    }
}

// Прив'язка подій до кнопок
if (heroTourBtn) heroTourBtn.onclick = () => openModal("tour");
if (navGetStartedBtn) navGetStartedBtn.onclick = () => openModal("register");
if (loginBtn) {
    loginBtn.onclick = (e) => { 
        e.preventDefault(); 
        openModal("login"); 
    };
}

// Закриття модалки
const closeBtn = document.querySelector(".close-modal");
if (closeBtn) {
    closeBtn.onclick = () => modal.style.display = "none";
}

window.onclick = (event) => { 
    if (event.target == modal) modal.style.display = "none"; 
};