//Formulario de login
const form = document.getElementById("loginForm");

// Mensajes de error
const message = document.getElementById("message");

// Inputs
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Forzar mensajes de required en inglés
emailInput.addEventListener("invalid", () => {
    emailInput.setCustomValidity("Please fill out this field");
});

passwordInput.addEventListener("invalid", () => {
    passwordInput.setCustomValidity("Please fill out this field");
});

// Limpiar el mensaje cuando el usuario escriba
emailInput.addEventListener("input", () => emailInput.setCustomValidity(""));
passwordInput.addEventListener("input", () => passwordInput.setCustomValidity(""));

form.addEventListener("submit", async (e) => {

    //Con esto evitamos que se recargue la pagina
    e.preventDefault();

    //Obetenemos los datos del formulario
    const email = emailInput.value;
    const password = passwordInput.value;

    try {

        //leer usuarios del archivo json
        const response = await fetch("./users.json");
        const users = await response.json();

        const user = users.find(user => user.email === email);

        //verificamos que el usuario exista
        if (!user) {

            message.textContent = "Email not found"

            return;
        }

        //verificamos contraseña

        if (user.password !== password) {

            message.textContent = "Incorrect password"

            return;
        }

        message.textContent = "";

        if (user.role === "seller") {

            window.location.href = "/admin";

        } else {

            window.location.href = "/products";

        }


        console.log(users);

    } catch (error) {

        console.error(error);
    }

});