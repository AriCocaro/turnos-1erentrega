import dotenv from 'dotenv';

// Cargamos las variables del archivo .env
dotenv.config();

// Validamos que las variables existan
if (!process.env.PORT || !process.env.NODE_ENV) {
  throw new Error('Faltan variables de entorno requeridas');
}

// Exportamos la configuración
const config = {
  port: Number(process.env.PORT),
  nodeEnv: process.env.NODE_ENV
};

export default config;