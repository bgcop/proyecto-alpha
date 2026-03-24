---
name: frontend-ux
description: Proporciona diseño de UI/UX y estandarización de componentes frontend. Úsalo cuando necesites crear interfaces de usuario, aplicar estilos, diseñar componentes modernos y responsivos, o mejorar la experiencia de usuario (UX) en aplicaciones web. Incluye guías de accesibilidad, paletas de colores, y patrones de diseño.
---

# Frontend UX & UI Design

Esta habilidad proporciona herramientas, directrices y flujos de trabajo para diseñar y estandarizar interfaces de usuario modernas, enfocadas en la experiencia del usuario, accesibilidad (a11y) y diseño responsivo.

## 🎯 Principios Base

1. **Mobile First**: Siempre diseña asumiendo pantallas pequeñas por defecto. Escala componentes usando media queries en lugar de adaptar pantallas grandes hacia abajo.
2. **Accesibilidad (a11y)**: Todo componente debe ser operable por teclado y tener contraste suficiente (WCAG AA mínimo). Si hay íconos o botones sin texto, incluye `aria-label`.
3. **Consistencia**: Utiliza paletas de colores unificadas, escalas de espaciado estándar (ej: múltiplos de 4px u 8px) y un sistema tipográfico definido.
4. **Feedback Visual**: Todo elemento interactivo debe tener estados `:hover`, `:focus` y `:active`. Todo procesamiento asíncrono debe mostrar un estado de "Cargando" (Spinners, Skeletons) y un resultado (Toast/Notificación).

## 🎨 Sistema de Diseño Rápido (Vanilla CSS)

Si no usas frameworks como Tailwind o Bootstrap, aplica estas variables CSS raíz (CSS Variables) en tus archivos `style.css` o `global.css` para mantener homogeneidad:

```css
:root {
  /* Colores - Primary scheme */
  --primary-50: #eff6ff;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  /* Status */
  --success: #10b981;
  --error: #ef4444;
  --warning: #f59e0b;
  /* Grises / Layout */
  --bg-color: #f8fafc;
  --text-main: #1e293b;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  
  /* Espaciado Básico */
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Bordes & Sombras */
  --radius-md: 6px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  
  /* Transiciones */
  --transition-fast: 150ms ease-in-out;
}
```

## 🧩 Patrones de Componentes Estándar

### 1. Botón Principal Accesible
Cualquier botón de llamada a la acción (CTA) debe verse y sentirse iterativo.

```css
.btn-primary {
  background-color: var(--primary-500);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
}

.btn-primary:hover {
  background-color: var(--primary-600);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

### 2. Inputs de Formulario Modernos
Los `input` no deben parecer del año 2005. Asegúrate de darles respiro.

```css
.input-modern {
  width: 100%;
  padding: 10px var(--spacing-md);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 1rem;
  color: var(--text-main);
  background-color: white;
  transition: border-color var(--transition-fast);
}

.input-modern:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-50);
}

.input-modern::placeholder {
  color: var(--text-muted);
}
```

### 3. Tarjetas (Cards)
Para envolver contenido, agrupa mediante sombras sutiles y bordes redondeados.

```css
.card {
  background: white;
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
}
```

## 📱 Buenas Prácticas de Layout

1. **Usa Flexbox para alineaciones 1D**: `display: flex; align-items: center; justify-content: space-between;` es tu mejor amigo para barras de navegación, filas de botones e inputs anexados.
2. **Usa CSS Grid para estructuras 2D**: Formularios de 2 columnas o galerías de tarjetas (`display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;`).
3. **Evita dar alturas fijas (`height`) a contenedores de texto**: Usa `min-height` o deja que el contenido estire la caja.

## 🗂 Estructuras y Referencias Recomendadas

Si el proyecto escala, organiza el front de esta manera:
```
src/
├── assets/          # Imágenes, íconos SVG
├── components/      # Bloques reusables (Botones, Cards, Navbars)
├── layouts/         # Estructuras de página envolventes
├── pages/           # Vistas completas
└── styles/          # Variables CSS y estilos globales
```

## 🚦 Tareas Típicas de Frontend UX
- **Auditoría de Interfaz**: "Revisa este HTML y mejóralo aplicando la habilidad de frontend-ux".
- **Refactorización a Sistema de Diseño**: "Mueve los colores quemados a variables de CSS".
- **Responsive Design**: "Haz que este `div` se vea como una columna en móviles pero como una grilla en desktop".