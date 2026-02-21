import express from "express"
import { config } from "./config/index.js";
import { connectDB } from './config/db.js';
import router from './router/index.route.js';

const PORT = config.PORT
const app = express();

await connectDB();

app.use(express.json());
app.use('/api',router)

app.listen(PORT, () => console.log('Server running on port', PORT));
