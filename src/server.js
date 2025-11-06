const app = require("./app");

const PORT = process.env.PORT || 8080;

// Para desarrollo local
if (!process.env.VERCEL && require.main === module) {
  const { exec } = require("child_process");

  const main = async () => {
    try {
      app.listen(PORT);
      await new Promise((resolve, reject) => {
        const migrate = exec(
          "sequelize db:migrate",
          { env: process.env },
          (err) => (err ? reject(err) : resolve())
        );

        // Forward stdout+stderr to this process
        migrate.stdout.pipe(process.stdout);
        migrate.stderr.pipe(process.stderr);
      });
      console.log(`👉 Server running on port ${PORT}`);
      console.log(`👉 Link http://localhost:${PORT}`);
    } catch (error) {
      console.log(error);
    }
  };

  main();
}

// Para Vercel - siempre exportar la app
module.exports = app;
