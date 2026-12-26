
// Access HTML elements

const password = document.getElementById("password");
const result = document.getElementById("result");
const strengthBar = document.getElementById("strength-bar");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const lengthDisplay = document.getElementById("length");


// Listen for changes in the password input

password.addEventListener("input", function() {

    // Calculate length and detect character types

    const length = password.value.length;

    const hasUppercase = /[A-Z]/.test(password.value);
    const hasLowercase = /[a-z]/.test(password.value);
    const hasNumber = /[0-9]/.test(password.value);
    const hasSpecial = /[^A-Za-z0-9\s]/.test(password.value);


    // Calculate password score

    let score = 0;

    if (length >= 8) score++;
    if (length >= 12) score++;
    if (hasUppercase) score++;
    if (hasLowercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;


    // Update score, length and strength bar

    scoreDisplay.textContent = "Score: " + score + "/6";

    lengthDisplay.textContent = "Length: " + length;

    strengthBar.style.width = (score / 6 * 100) + "%";


    // Classify password strength

    if (length === 0) {

        result.textContent = "Waiting for input...";
        result.className = "";
        strengthBar.style.backgroundColor = "transparent";

    } else if (length < 8 || score <= 2) {

        result.textContent = "Weak";
        result.className = "weak";
        strengthBar.style.backgroundColor = "#dc2626";

    } else if (score <= 4) {

        result.textContent = "Moderate";
        result.className = "moderate";
        strengthBar.style.backgroundColor = "#d97706";

    } else {

        result.textContent = "Strong";
        result.className = "strong";
        strengthBar.style.backgroundColor = "#16a34a";

    }


    // Generate improvement suggestions

    const suggestions = [];

    if (length < 12)
        suggestions.push("Try using a longer password.");

    if (!hasUppercase)
        suggestions.push("Include an uppercase letter.");

    if (!hasLowercase)
        suggestions.push("Include a lowercase letter.");

    if (!hasNumber)
        suggestions.push("Include a digit.");

    if (!hasSpecial)
        suggestions.push("Include a special character.");


    // Display suggestions

    if (length === 0) {

        feedback.textContent = "";

    } else if (suggestions.length === 0) {

        feedback.textContent = "All demonstration criteria satisfied.";

    } else {

        feedback.textContent = suggestions.join("\n");

    }

});
