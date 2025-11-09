'use strict';
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Hashear la contraseña del admin
    const hashedPassword = await bcrypt.hash('Admin123!', 10);
    
    // Insertar usuario administrador inicial
    await queryInterface.bulkInsert('Users', [
      {
        firstName: 'Admin',
        lastName: 'System',
        email: 'admin@bookapp.com',
        password: hashedPassword,
        gender: 'male',
        role: 1, // 👑 ADMIN - Solo se puede crear vía seed
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ], {});

    console.log('✅ Usuario administrador creado: admin@bookapp.com / Admin123!');
  },

  async down(queryInterface, Sequelize) {
    // Eliminar el admin si se revierte el seed
    await queryInterface.bulkDelete('Users', {
      email: 'admin@bookapp.com'
    }, {});

    console.log('❌ Usuario administrador eliminado');
  }
};
