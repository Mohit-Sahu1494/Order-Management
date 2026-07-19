import config from "./src/config/config.js";
import connectDB from "./src/config/db.config.js";
import app from "./app.js";
import { startCron } from "./src/config/corn.js";

connectDB()
  .then(() => {
    app.listen(config.PORT, () => {
      console.log(`Server running on port ${config.PORT}`);

      startCron(); // Start scheduler
    });
  })
  .catch((err) => {
    console.log(err);
  });

