import config from "./src/config/config.js";
import connectDB from "./src/config/db.config.js";
import app from "./app.js";
await connectDB();

app.listen(config.PORT,()=>{
    console.log("Server is running  at : ",config.PORT);
})


