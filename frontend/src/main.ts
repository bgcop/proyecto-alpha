const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <div>
    <input type="text" id="userInput" placeholder="Ingresa texto..." style="padding: 10px; width: 300px;" />
    <button id="submitBtn" style="padding: 10px;">Enviar a NestJS</button>
    <h3 style="margin-top: 20px;">Respuesta del Servidor:</h3>
    <div id="responseBox" style="padding: 20px; border: 1px dashed #ccc; width: 80%; max-width: 400px; margin: 0 auto; min-height: 50px;"></div>
  </div>
`

const btn = document.getElementById('submitBtn');
const input = document.getElementById('userInput') as HTMLInputElement;
const responseBox = document.getElementById('responseBox');

btn?.addEventListener('click', async () => {
  const value = input.value;
  responseBox!.innerHTML = "<i>Cargando...</i>";
  try {
    const res = await fetch('http://localhost:3000/api/echo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: value })
    });
    const parsed = await res.json();
    responseBox!.innerHTML = `<strong>Servidor eco retornó:</strong> ${parsed.data}`;
  } catch(e) {
    responseBox!.innerHTML = `<span style="color: red">Error de red (¿está encendido NestJS?)</span>`;
  }
});
