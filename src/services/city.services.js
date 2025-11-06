const { City } = require("../models");

class CityService {
    // Obtener todas las ciudades
    async getAllCities() {
        try {
            const cities = await City.findAll({
                order: [['country', 'ASC'], ['name', 'ASC']]
            });
            return cities;
        } catch (error) {
            throw new Error(`Error al obtener ciudades: ${error.message}`);
        }
    }

    // Obtener ciudad por ID
    async getCityById(id) {
        try {
            const foundCity = await City.findByPk(id);
            if (!foundCity) {
                throw new Error("Ciudad no encontrada");
            }
            return foundCity;
        } catch (error) {
            throw new Error(`Error al obtener ciudad: ${error.message}`);
        }
    }

    // Obtener ciudades por país
    async getCitiesByCountry(country) {
        try {
            const cities = await City.findAll({
                where: { country },
                order: [['name', 'ASC']]
            });
            return cities;
        } catch (error) {
            throw new Error(`Error al obtener ciudades por país: ${error.message}`);
        }
    }

    // Verificar si ya existe una ciudad con el mismo nombre y país
    async getCityByNameAndCountry(name, country) {
        try {
            const foundCity = await City.findOne({
                where: { name, country }
            });
            return foundCity;
        } catch (error) {
            throw new Error(`Error al buscar ciudad: ${error.message}`);
        }
    }

    // Crear nueva ciudad
    async createCity(cityData) {
        try {
            const { name, country, countryId } = cityData;

            // Verificar si la ciudad ya existe en ese país
            const existingCity = await this.getCityByNameAndCountry(name, country);
            if (existingCity) {
                throw new Error(`La ciudad ${name} ya existe en ${country}`);
            }

            // Crear ciudad
            const newCity = await City.create({
                name,
                country,
                countryId,
            });

            return newCity;
        } catch (error) {
            throw new Error(`Error al crear ciudad: ${error.message}`);
        }
    }

    // Actualizar ciudad
    async updateCity(id, cityData) {
        try {
            const foundCity = await City.findByPk(id);
            if (!foundCity) {
                throw new Error("Ciudad no encontrada");
            }

            // Si se está cambiando el nombre o país, verificar que no exista la combinación
            if (cityData.name || cityData.country) {
                const name = cityData.name || foundCity.name;
                const country = cityData.country || foundCity.country;

                const existingCity = await this.getCityByNameAndCountry(name, country);
                if (existingCity && existingCity.id !== parseInt(id)) {
                    throw new Error(`La ciudad ${name} ya existe en ${country}`);
                }
            }

            await foundCity.update(cityData);
            return foundCity;
        } catch (error) {
            throw new Error(`Error al actualizar ciudad: ${error.message}`);
        }
    }

    // Eliminar ciudad
    async deleteCity(id) {
        try {
            const foundCity = await City.findByPk(id);
            if (!foundCity) {
                throw new Error("Ciudad no encontrada");
            }

            await foundCity.destroy();
            return { message: "Ciudad eliminada correctamente" };
        } catch (error) {
            throw new Error(`Error al eliminar ciudad: ${error.message}`);
        }
    }
}

module.exports = new CityService();
