const { exec } = require("child_process");

const testMigrate = async () => {
  try {
    await new Promise((resolve, reject) => {
      const reset = exec(
        "sequelize db:migrate:undo:all && sequelize db:migrate",
        { env: process.env },
        (err) => (err ? reject(err) : resolve())
      );
      console.log("successfully migrated - reset database");

      // Forward stdout+stderr to this process
      reset.stdout.pipe(process.stdout);
      reset.stderr.pipe(process.stderr);
    });

    const PORT = process.env.PORT || 8080;
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🔗 Link http://localhost:${PORT}`);
  } catch (error) {
    console.log(error);
  }
};

testMigrate();
