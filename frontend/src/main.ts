import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="card">
    <h1 class="card-title">Echo Tester</h1>
    <p style="color: var(--text-muted); text-align: center; margin-bottom: 24px;">Envía tu evento a la API NestJS</p>
    
    <input 
      type="text" 
      id="message" 
      class="input-modern"
      placeholder="Ingresa un texto..." 
      aria-label="Caja de texto para el eco"
    >
    <button id="sendBtn" class="btn-primary" aria-label="Enviar texto a NestJS">
      Enviar Mensaje
    </button>
    
    <div id="responseContainer" style="display: none;">
      <div class="response-area">
        <strong style="color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase;">RESPUESTA:</strong><br/>
        <span id="response" style="font-size: 1.1rem; font-weight: 500;"></span>
      </div>
    </div>
  </div>
`

const btn = document.getElementById('sendBtn');
const input = document.getElementById('message') as HTMLInputElement;
const responseSpan = document.getElementById('response');
const responseContainer = document.getElementById('responseContainer');

btn?.addEventListener('click', async () => {
  const text = input.value;
  if (!text) {
    input.focus();
    return;
  }
  
  responseContainer!.style.display = 'block';
  responseSpan!.innerHTML = "<span style='color: var(--text-muted)'>Cargando NestJS...</span>";
  btn.innerHTML = "Procesando...";
  btn.setAttribute('disabled', '');
  
  try {
    const res = await fetch('http://localhost:3000/api/echo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text }) 
    });
    const parsed = await res.json();
    responseSpan!.innerText = parsed.data || "Sin respuesta";
  } catch (error) {
    responseSpan!.innerHTML = "<span style='color: var(--error)'>❌ Error CORS o Servidor Apagado</span>";
  } finally {
    btn.innerHTML = "Enviar Mensaje";
    btn.removeAttribute('disabled');
  }
});
