# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Estructure src:
src/
├── api/              # Servicios, Axios, Fetch (integración con pasarelas, Moodle, etc.)
├── assets/           # Imágenes, íconos, fuentes
├── components/       # Componentes "Átomos" y "Moléculas" (reutilizables en toda la app)
│   ├── ui/           # Botones, Inputs, Modales genéricos
│   ├── layout/       # Navbar, Footer, Sidebar
│   └── common/       # Componentes transversales
├── features/         # Lógica específica por dominio (Layout + Estado + Componentes locales)
│   ├── auth/         # Login, Registro, Recuperar contraseña
│   ├── courses/      # Lista de clases, VideoPlayer (HLS), Progreso
│   └── profile/      # Configuración de usuario, NIT, Facturación
├── hooks/            # Custom Hooks (useAuth, usePayments, useStreaming)
├── pages/            # Componentes de página (solo orquestan componentes de features)
├── routes/           # Configuración de React Router y Middlewares
├── store/            # Estado global (Zustand o Redux Toolkit)
└── utils/            # Funciones puras, validaciones, formateadores de moneda (BOB)


Titulos:

Prop	    Tipo	    Default	Opciones
titulo	    string	    required	-
subtitulo	string	    null	-
alineacion	string	    'center'	'center', 'left', 'right'
tamanio	    string	    'large'	'small', 'medium', 'large'
efecto	    string	    'gradient'	'gradient', 'underline', 'glitch', 'shadow', 'neon', 'typewriter'
icono	    string/node	null	cualquier emoji o icono
badge	    string	    null	texto del badge
className	string	    ''	clases adicionales