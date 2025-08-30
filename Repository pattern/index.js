import express from 'express'
import router from './todoRoutes.js'
import { logRequest, errorHandler } from './middleware.js'
import connectDb from "./db.js";

const app = express();
const PORT = 3000

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logRequest);
app.use(errorHandler);

app.use('/todos', router)

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});