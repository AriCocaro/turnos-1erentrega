
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

class ServiceManager {

  constructor() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    this.filePath = path.join(__dirname, '../data/services.json');
  }

  // Leer los servicios
  async readServices() {
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data);
  }

  // Guardar los servicios
  async writeServices(services) {
    const data = JSON.stringify(services, null, 2);
    await fs.writeFile(this.filePath, data, 'utf-8');
  }

  // Obtener todos los servicios
  async getServices() {
    return await this.readServices();
  }

  // Obtener un servicio por ID
  async getServiceById(id) {
    const services = await this.readServices();

    return services.find(service => service.id === Number(id)) || null;
  }

  // Agregar un servicio
  async addService(serviceData) {
    const requiredFields = [
      'name',
      'description',
      'duration',
      'price',
      'category',
      'available'
    ];

    const isComplete = requiredFields.every(field =>
      Object.hasOwn(serviceData, field)
    );

    if (!isComplete) {
      throw new Error('El servicio está incompleto');
    }

    if (
      typeof serviceData.name !== 'string' ||
      !serviceData.name.trim() ||
      typeof serviceData.description !== 'string' ||
      !serviceData.description.trim() ||
      typeof serviceData.category !== 'string' ||
      !serviceData.category.trim() ||
      typeof serviceData.duration !== 'number' ||
      !Number.isFinite(serviceData.duration) ||
      serviceData.duration <= 0 ||
      typeof serviceData.price !== 'number' ||
      !Number.isFinite(serviceData.price) ||
      serviceData.price < 0 ||
      typeof serviceData.available !== 'boolean'
    ) {
      throw new Error('Los datos del servicio no son válidos');
    }

    const services = await this.readServices();

    const newId = services.length > 0
      ? Math.max(...services.map(service => service.id)) + 1
      : 1;

    const newService = {
      id: newId,
      name: serviceData.name.trim(),
      description: serviceData.description.trim(),
      duration: serviceData.duration,
      price: serviceData.price,
      category: serviceData.category.trim(),
      available: serviceData.available
    };

    services.push(newService);

    await this.writeServices(services);

    return newService;
  }

  // Actualizar un servicio
  async updateService(id, updatedData) {
    const services = await this.readServices();

    const index = services.findIndex(
      service => service.id === Number(id)
    );

    if (index === -1) {
      return null;
    }

    const { id: ignoredId, ...dataToUpdate } = updatedData;

    const updatedService = {
      ...services[index],
      ...dataToUpdate,
      id: services[index].id
    };

    const isValid =
      typeof updatedService.name === 'string' &&
      Boolean(updatedService.name.trim()) &&
      typeof updatedService.description === 'string' &&
      Boolean(updatedService.description.trim()) &&
      typeof updatedService.category === 'string' &&
      Boolean(updatedService.category.trim()) &&
      typeof updatedService.duration === 'number' &&
      Number.isFinite(updatedService.duration) &&
      updatedService.duration > 0 &&
      typeof updatedService.price === 'number' &&
      Number.isFinite(updatedService.price) &&
      updatedService.price >= 0 &&
      typeof updatedService.available === 'boolean';

    if (!isValid) {
      throw new Error('Los datos actualizados no son válidos');
    }

    services[index] = updatedService;

    await this.writeServices(services);

    return updatedService;
  }

  // Eliminar un servicio
  async deleteService(id) {
    const services = await this.readServices();

    const index = services.findIndex(
      service => service.id === Number(id)
    );

    if (index === -1) {
      return null;
    }

    const deletedService = services.splice(index, 1)[0];

    await this.writeServices(services);

    return deletedService;
  }
}

export default ServiceManager;
