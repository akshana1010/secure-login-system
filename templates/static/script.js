// ==========================
// DARK MODE
// ==========================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.textContent = "☀️";

    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";

    });

}


// ==========================
// SHOW / HIDE PASSWORD
// ==========================

function togglePassword(inputId, button) {

    const input =
        document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";

        button.textContent = "🙈";

    } else {

        input.type = "password";

        button.textContent = "👁️";

    }

}


// ==========================
// PASSWORD STRENGTH
// ==========================

const passwordInput =
    document.getElementById("password");

const strengthBar =
    document.getElementById("strengthBar");

const strengthText =
    document.getElementById("strengthText");


if (passwordInput) {

    passwordInput.addEventListener(
        "input",
        function () {

            const password =
                passwordInput.value;

            let strength = 0;


            if (password.length >= 8) {
                strength++;
            }

            if (/[A-Z]/.test(password)) {
                strength++;
            }

            if (/[a-z]/.test(password)) {
                strength++;
            }

            if (/[0-9]/.test(password)) {
                strength++;
            }

            if (/[^A-Za-z0-9]/.test(password)) {
                strength++;
            }


            const percentage =
                strength * 20;

            strengthBar.style.width =
                percentage + "%";


            if (strength <= 1) {

                strengthText.textContent =
                    "Weak password";

            } else if (strength <= 3) {

                strengthText.textContent =
                    "Medium password";

            } else {

                strengthText.textContent =
                    "Strong password";

            }

        }
    );

}