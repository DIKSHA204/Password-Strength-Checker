// =========================
// Password Strength Checker
// =========================

const password = document.getElementById("password");
const eyeBtn = document.getElementById("eyeBtn");

const length = document.getElementById("length");
const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const special = document.getElementById("special");

const strength = document.getElementById("strength");
const score = document.getElementById("score");
const crackTime = document.getElementById("crackTime");
const warning = document.getElementById("warning");
const bar = document.getElementById("bar");

// -------------------------
// Show / Hide Password
// -------------------------
eyeBtn.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        eyeBtn.innerHTML = "🙈";
    } else {
        password.type = "password";
        eyeBtn.innerHTML = "👁️";
    }

});

// -------------------------
// Live Password Checking
// -------------------------
password.addEventListener("input", checkPassword);

// -------------------------
// Password Checker
// -------------------------
function checkPassword() {

    let pass = password.value;
    let marks = 0;

    warning.innerHTML = "";

    // Common Password Detection
    let common = [
        "123456",
        "password",
        "admin",
        "qwerty",
        "abc123",
        "12345678"
    ];

    if (common.includes(pass.toLowerCase())) {

        warning.innerHTML = "⚠ This is a very common password.";

    }

    // Length
    if (pass.length >= 8) {
        length.innerHTML = "✅ Minimum 8 Characters";
        marks += 20;
    } else {
        length.innerHTML = "❌ Minimum 8 Characters";
    }

    // Uppercase
    if (/[A-Z]/.test(pass)) {
        upper.innerHTML = "✅ One Uppercase Letter";
        marks += 20;
    } else {
        upper.innerHTML = "❌ One Uppercase Letter";
    }

    // Lowercase
    if (/[a-z]/.test(pass)) {
        lower.innerHTML = "✅ One Lowercase Letter";
        marks += 20;
    } else {
        lower.innerHTML = "❌ One Lowercase Letter";
    }

    // Number
    if (/[0-9]/.test(pass)) {
        number.innerHTML = "✅ One Number";
        marks += 20;
    } else {
        number.innerHTML = "❌ One Number";
    }

    // Special Character
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pass)) {
        special.innerHTML = "✅ One Special Character";
        marks += 20;
    } else {
        special.innerHTML = "❌ One Special Character";
    }

    // Score
    score.innerHTML = "Score : " + marks + " / 100";

    // Progress Bar
    bar.style.width = marks + "%";

    // Strength
    if (marks <= 40) {

        strength.innerHTML = "Strength : Weak ❌";
        bar.style.background = "red";
        crackTime.innerHTML = "Estimated Crack Time : Few Seconds";

    } else if (marks <= 80) {

        strength.innerHTML = "Strength : Medium ⚠";
        bar.style.background = "orange";
        crackTime.innerHTML = "Estimated Crack Time : Few Days";

    } else {

        strength.innerHTML = "Strength : Strong 💪";
        bar.style.background = "green";
        crackTime.innerHTML = "Estimated Crack Time : Several Years";

    }

}

// -------------------------
// Password Generator
// -------------------------

document.getElementById("generateBtn").addEventListener("click", function() {

    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let newPassword = "";

    for (let i = 0; i < 12; i++) {

        let random = Math.floor(Math.random() * chars.length);

        newPassword += chars[random];

    }

    password.value = newPassword;

    checkPassword();

});

// -------------------------
// Copy Password
// -------------------------

document.getElementById("copyBtn").addEventListener("click", function() {

    navigator.clipboard.writeText(password.value);

    alert("✅ Password Copied Successfully");

});