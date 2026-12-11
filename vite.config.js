// Vite prepara los módulos para el navegador y genera la versión de producción.
import * as vite from 'vite';
// Este complemento integra React y actualiza la vista al guardar componentes.
import * as pluginReact from '@vitejs/plugin-react';

// Exportamos la configuración que Vite leerá al arrancar.
export default vite.defineConfig({
  plugins: [pluginReact.default()],
});
