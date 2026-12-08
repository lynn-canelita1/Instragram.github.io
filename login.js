
import { supabase } from "./supabase.js";

const formulario = document.getElementById("login-form");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    mensaje.textContent = "Verificando tus datos...";

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        mensaje.textContent = "Error: " + error.message;
        return;
    }

    mensaje.textContent = "¡Bienvenido! Acceso correcto.";

    window.location.href = "./panel.html";
});
