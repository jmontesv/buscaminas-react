# 💣 Buscaminas React

Un juego clásico de Buscaminas desarrollado con **React** y **Vite**.

---

## 📋 Descripción

Implementación del clásico juego **Buscaminas** utilizando React como librería principal. El objetivo es descubrir todas las celdas del tablero sin detonar ninguna mina, usando las pistas numéricas para deducir su ubicación.

---

## 🚀 Tecnologías

- **React** — Librería de interfaz de usuario
- **Vite** — Herramienta de build y servidor de desarrollo
- **JavaScript (ES6+)**
- **CSS**
- **ESLint** — Linting y calidad de código

---

## 📁 Estructura del proyecto

```
buscaminas-react/
├── public/              # Archivos estáticos públicos
├── src/                 # Código fuente principal
├── index.html           # Punto de entrada HTML
├── vite.config.js       # Configuración de Vite
├── eslint.config.js     # Configuración de ESLint
├── package.json         # Dependencias y scripts
└── README.md
```

---

## ⚙️ Instalación y uso

### Prerrequisitos

- [Node.js](https://nodejs.org/) v18 o superior
- npm o yarn

### Pasos

1. **Clona el repositorio:**

   ```bash
   git clone https://github.com/jmontesv/buscaminas-react.git
   cd buscaminas-react
   ```

2. **Instala las dependencias:**

   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

4. Abre tu navegador en `http://localhost:5173`

### Otros scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Genera la build de producción |
| `npm run preview` | Previsualiza la build de producción |
| `npm run lint` | Ejecuta ESLint para revisar el código |

---

## 🎮 Cómo jugar

- **Clic izquierdo** sobre una celda para revelarla.
- **Clic derecho** sobre una celda para marcarla con una bandera 🚩 si sospechas que hay una mina.
- Los números indican cuántas minas hay en las celdas adyacentes.
- ¡Ganas si descubres todas las celdas sin minas!
- ¡Pierdes si haces clic en una mina! 💥

## 📄 Licencia

Este proyecto es de código abierto. Consulta el repositorio para más detalles.

---

*Desarrollado por [jmontesv](https://github.com/jmontesv)*

