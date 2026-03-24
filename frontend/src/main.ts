import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div style="font-family: Arial, sans-serif; text-align: center; margin-top: 50px;">
    <h1>Echo Tester - Proyecto Alpha</h1>
    <input 
      type="text" 
      id="message" 
      placeholder="Ingresa un texto..." 
      style="padding: 10px; font-size: 16px; width: 300px; margin-right: 10px;"
    >
    <button id="sendBtn" style="padding: 10px; font-size: 16px; cursor: pointer;">
      Enviar a NestJS
    </button>
    <div style="margin-top: 20px; font-size: 18px;">
      <b>Respuesta del Backend:</b> <span id="response" style="color: blue;"></span>
    </div>
  </div>
`

const btn = document.getElementById('sendBtn');
const input = document.getElementById('message') as HTMLInputElement;
const responseSpan = document.getElementById('response');

btn?.addEventListener('click', async () => {
  const text = input.value;
  responseSpan!.innerText = "Esperando...";
  try {
    const res = await fetch('http://localhost:3000/api/echo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text }) // Actualizado al input validado por Backend (message)
    });
    const parsed = await res.json();
    responseSpan!.innerText = parsed.data || "Sin respuesta"; // Lee el response (data)
  } catch (error) {
    responseSpan!.innerText = "❌ Error de conexión CORS/Servidor caído";
  }
});
