const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class UserService {
  // Obtener todos los usuarios
  async getAllUsers() {
    try {
      const users = await User.findAll({
        attributes: { exclude: ["password"] }, // Excluir password de la respuesta
      });
      return users;
    } catch (error) {
      throw new Error(`Error al obtener usuarios: ${error.message}`);
    }
  }

  // Obtener usuario por ID
  async getUserById(id) {
    try {
      const foundUser = await User.findByPk(id, {
        attributes: { exclude: ["password"] }, // Excluir password de la respuesta
      });
      if (!foundUser) {
        throw new Error("Usuario no encontrado");
      }
      return foundUser;
    } catch (error) {
      throw new Error(`Error al obtener usuario: ${error.message}`);
    }
  }

  // Obtener usuario por email
  async getUserByEmail(email) {
    try {
      const foundUser = await User.findOne({
        where: { email },
      });
      return foundUser;
    } catch (error) {
      throw new Error(`Error al buscar usuario por email: ${error.message}`);
    }
  }

  // Crear nuevo usuario
  async createUser(userData) {
    try {
      const { firstName, lastName, email, password, gender } = userData;

      // Verificar si el usuario ya existe
      const existingUser = await this.getUserByEmail(email);
      if (existingUser) {
        throw new Error("El usuario ya existe con ese email");
      }

      // Encriptar contraseña
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Crear usuario - SIEMPRE con role 4 (USER) en registro público
      const newUser = await User.create({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        gender,
        role: 4, // 🔒 Forzado: Solo se puede registrar como USER
      });

      // Retornar sin password
      const { password: _, ...userWithoutPassword } = newUser.toJSON();
      return userWithoutPassword;
    } catch (error) {
      throw new Error(`Error al crear usuario: ${error.message}`);
    }
  }

  // Actualizar usuario
  async updateUser(id, userData) {
    try {
      const foundUser = await User.findByPk(id);
      if (!foundUser) {
        throw new Error("Usuario no encontrado");
      }

      // Si se está actualizando la contraseña, encriptarla
      if (userData.password) {
        const saltRounds = 10;
        userData.password = await bcrypt.hash(userData.password, saltRounds);
      }

      await foundUser.update(userData);

      // Retornar sin password
      const { password: _, ...userWithoutPassword } = foundUser.toJSON();
      return userWithoutPassword;
    } catch (error) {
      throw new Error(`Error al actualizar usuario: ${error.message}`);
    }
  }

  // Eliminar usuario
  async deleteUser(id) {
    try {
      const foundUser = await User.findByPk(id);
      if (!foundUser) {
        throw new Error("Usuario no encontrado");
      }

      await foundUser.destroy();
      return { message: "Usuario eliminado correctamente" };
    } catch (error) {
      throw new Error(`Error al eliminar usuario: ${error.message}`);
    }
  }

  // Login de usuario
  async loginUser(email, password) {
    try {
      const foundUser = await this.getUserByEmail(email);
      if (!foundUser) {
        throw new Error("Credenciales inválidas");
      }

      // Verificar contraseña
      const isValidPassword = await bcrypt.compare(
        password,
        foundUser.password
      );
      if (!isValidPassword) {
        throw new Error("Credenciales inválidas");
      }

      // Generar JWT token
      const token = jwt.sign(
        {
          id: foundUser.id,
          email: foundUser.email,
        },
        process.env.TOKEN_SECRET,
        { expiresIn: "24h" }
      );

      // Retornar usuario sin password y token
      const { password: _, ...userWithoutPassword } = foundUser.toJSON();
      return {
        user: userWithoutPassword,
        token,
      };
    } catch (error) {
      throw new Error(`Error en login: ${error.message}`);
    }
  }
}

module.exports = new UserService();
