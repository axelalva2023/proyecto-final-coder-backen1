const socket = io()

const formulario = document.querySelector("form")

formulario.addEventListener("submit", async (e) => {
    e.preventDefault()
    const mensaje = e.target.mensaje.value

    socket.emit("nuevo-mensaje", mensaje)

    e.target.mensaje.value = ""
})

socket.on("mensaje", async (mensaje) => {
    const caja = document.getElementById("chat-box")
    caja.innerHTML += `<p>${mensaje}</p>`
})