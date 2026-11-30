import config from './config/env.config.js';
import ServiceManager from './managers/ServiceManager.js';

const manager = new ServiceManager();

const main = async () => {
  console.log('Proyecto iniciado correctamente');
  console.log('Puerto:', config.port);
  console.log('Entorno:', config.nodeEnv);

  const services = await manager.getServices();

  console.log('Servicios disponibles:', services);
};

main();