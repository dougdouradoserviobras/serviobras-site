/*
Versão compacta pronta para Vercel do site ServiObras
Inclui React + Tailwind + Formspree configurado

Estrutura dos arquivos:
serviobras-vercel/
├─ package.json
├─ tailwind.config.js
├─ postcss.config.js
├─ pages/
│  └─ index.jsx
├─ styles/
│  └─ globals.css
*/

// package.json
{
  "name": "serviobras-vercel",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest",
    "tailwindcss": "latest",
    "postcss": "latest",
    "autoprefixer": "latest"
  }
}

// tailwind.config.js
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}

// postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

// styles/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

// pages/index.jsx
import React from 'react';
import '../styles/globals.css';

const Home = () => {
  return (
    <div className="font-sans text-gray-800">
      <section className="bg-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">ServiObras Reformas en General</h1>
        <p className="text-lg mb-6">Reformas, reparaciones y mantenimiento en Girona</p>
        <a href="#contact" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Solicitar presupuesto</a>
      </section>
      <section className="py-20 bg-gray-50 text-center px-6">
        <h2 className="text-3xl font-semibold mb-4">Sobre Nosotros</h2>
        <p className="max-w-2xl mx-auto text-gray-700">ServiObras conecta clientes con profesionales de confianza en reformas y reparaciones. Garantizamos calidad, rapidez y un trato cercano.</p>
      </section>
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-semibold mb-8">Servicios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="p-4 border rounded-lg">Albañilería</div>
          <div className="p-4 border rounded-lg">Pintura</div>
          <div className="p-4 border rounded-lg">Colocación de suelos y revestimientos</div>
          <div className="p-4 border rounded-lg">Electricidad y reparaciones generales</div>
        </div>
      </section>
      <section className="py-20 bg-gray-50 text-center px-6">
        <h2 className="text-3xl font-semibold mb-8">Cómo Trabajamos</h2>
        <ol className="list-decimal list-inside max-w-2xl mx-auto text-left text-gray-700 space-y-4">
          <li>El cliente solicita el servicio.</li>
          <li>ServiObras conecta con el profesional adecuado.</li>
          <li>Trabajo realizado con garantía y seguimiento.</li>
        </ol>
      </section>
      <section id="contact" className="py-20 text-center px-6">
        <h2 className="text-3xl font-semibold mb-8">Contáctanos</h2>
        <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="max-w-lg mx-auto flex flex-col gap-4">
          <input type="text" name="nombre" placeholder="Nombre" className="border rounded-lg px-4 py-2" required />
          <input type="email" name="email" placeholder="Correo electrónico" className="border rounded-lg px-4 py-2" required />
          <textarea name="mensaje" placeholder="Mensaje" className="border rounded-lg px-4 py-2 h-32" required></textarea>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Enviar</button>
        </form>
      </section>
      <footer className="bg-white py-8 text-center text-gray-600">
        <p>Contacto: dougdadsespanha@gmail.com</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="https://facebook.com/serviobrasgirona" className="hover:text-blue-600">Facebook</a>
          <a href="https://instagram.com/serviobrasgirona" className="hover:text-pink-500">Instagram</a>
        </div>
        <p className="mt-4 text-sm">&copy; 2025 ServiObras Reformas en General. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Home;
