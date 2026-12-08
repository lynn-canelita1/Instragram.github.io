
import { supabase } from "./supabase.js";

const correo = document.getElementById("correo");
const usuario = document.getElementById("usuario");
const mensaje = document.getElementById("mensaje");
const actividades = document.getElementById("actividades");
const cerrarSesion = document.getElementById("cerrar-sesion");

async function cargarPanel() {

    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        window.location.href = "./Login.html";
        return;
    }

    const user = data.user;

    correo.textContent = user.email;
    usuario.textContent =
        user.user_metadata?.username || "Sin nombre";

    const { data: registros, error: errorRegistros } =
        await supabase
            .from("activity_logs")
            .select("event_type, created_at")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(10);

    actividades.innerHTML = "";

    if (errorRegistros) {
        actividades.textContent = "No se pudo cargar la actividad.";
        return;
    }

    if (!registros || registros.length === 0) {
        actividades.textContent = "Todavía no hay actividad.";
        return;
    }

    registros.forEach(registro => {
        const elemento = document.createElement("li");

        elemento.textContent =
            registro.event_type + " | " +
            new Date(registro.created_at).toLocaleString();

        actividades.appendChild(elemento);
    });
}

cerrarSesion.addEventListener("click", async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
        mensaje.textContent = "No se pudo cerrar la sesión.";
        return;
    }

    window.location.href = "./Login.html";
});

cargarPanel();
