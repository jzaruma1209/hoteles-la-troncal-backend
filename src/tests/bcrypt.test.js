const bcrypt = require("bcrypt");

describe("Bcrypt Integration Tests", () => {
  describe("Password hashing and verification", () => {
    it("debería encriptar una contraseña correctamente", async () => {
      // Propósito: Generar un hash de una contraseña y verificar que no coincide con la original y tiene formato bcrypt.
      const password = "miContraseñaSecreta123";
      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(password, saltRounds);

      expect(hashedPassword).not.toBe(password);
      expect(hashedPassword.length).toBeGreaterThan(50);
      expect(hashedPassword).toMatch(/^\$2[aby]\$/); // bcrypt format
    });

    it("debería verificar una contraseña correcta", async () => {
      // Propósito: Comprobar que bcrypt.compare retorna true para la contraseña correcta.
      const password = "contraseñaTest456";
      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const isValid = await bcrypt.compare(password, hashedPassword);

      expect(isValid).toBe(true);
    });

    it("debería fallar con una contraseña incorrecta", async () => {
      // Propósito: Verificar que compare retorna false para una contraseña incorrecta.
      const password = "contraseñaCorrecta";
      const wrongPassword = "contraseñaIncorrecta";
      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const isValid = await bcrypt.compare(wrongPassword, hashedPassword);

      expect(isValid).toBe(false);
    });

    it("debería generar diferentes hashes para la misma contraseña", async () => {
      // Propósito: Confirmar que bcrypt genera salts aleatorios produciendo hashes distintos para la misma contraseña,
      // y que ambos hashes validan la contraseña original.
      const password = "mismAcontraseña";
      const saltRounds = 10;

      const hash1 = await bcrypt.hash(password, saltRounds);
      const hash2 = await bcrypt.hash(password, saltRounds);

      expect(hash1).not.toBe(hash2);

      // Pero ambos deben ser válidos para la misma contraseña
      expect(await bcrypt.compare(password, hash1)).toBe(true);
      expect(await bcrypt.compare(password, hash2)).toBe(true);
    });

    it("debería manejar diferentes niveles de salt", async () => {
      // Propósito: Verificar que distintos cost (salt rounds) generan hashes distintos pero válidos.
      const password = "testPassword";

      const hash10 = await bcrypt.hash(password, 10);
      const hash12 = await bcrypt.hash(password, 12);

      expect(hash10).not.toBe(hash12);
      expect(await bcrypt.compare(password, hash10)).toBe(true);
      expect(await bcrypt.compare(password, hash12)).toBe(true);
    });

    it("debería manejar caracteres especiales en contraseñas", async () => {
      // Propósito: Confirmar que bcrypt puede procesar contraseñas con caracteres especiales.
      const password = "P@ssw0rd!#$%&*()";
      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const isValid = await bcrypt.compare(password, hashedPassword);

      expect(isValid).toBe(true);
    });

    it("debería manejar contraseñas largas", async () => {
      // Propósito: Verificar que bcrypt maneja contraseñas muy largas correctamente.
      const password =
        "Esta es una contraseña muy larga que contiene muchos caracteres para probar que bcrypt puede manejar contraseñas extensas sin problemas";
      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const isValid = await bcrypt.compare(password, hashedPassword);

      expect(isValid).toBe(true);
    });
  });

  describe("Error handling", () => {
    it("debería manejar contraseñas vacías", async () => {
      // Propósito: Asegurar que bcrypt puede hashear y comparar una cadena vacía sin fallos.
      const password = "";
      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const isValid = await bcrypt.compare(password, hashedPassword);

      expect(isValid).toBe(true);
    });

    it("debería retornar false con hash inválido", async () => {
      // Propósito: Verificar el comportamiento frente a un hash mal formado: retornar false o lanzar error.
      const password = "testPassword";
      const invalidHash = "hashInvalido";

      try {
        const result = await bcrypt.compare(password, invalidHash);
        expect(result).toBe(false);
      } catch (error) {
        // Si arroja error, es el comportamiento esperado también
        expect(error).toBeDefined();
      }
    });
  });
});
