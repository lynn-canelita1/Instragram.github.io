
import { supabase } from "./supabase.js";

const formulario = document.getElementById("registro-form");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document
        .getElementById("username").value.trim();

    const email = document
        .getElementById("email").value.trim();

    const password = document
        .getElementById("password").value;

    const confirmPassword = document
        .getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        mensaje.textContent = "Las contraseñas no coinciden.";
        return;
    }

    mensaje.textContent = "Creando tu cuenta...";

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                username: username
            }
        }
    });

    if (error) {
        mensaje.textContent = "Error: " + error.message;
        return;
    }

    mensaje.textContent =
        "¡Registro realizado! Si se solicita confirmación, revisa tu correo electrónico.";

    formulario.reset();
});
