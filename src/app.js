import 'express-async-errors';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import router from './routes/index.js';
import { sequelize } from './models/index.js';
import errorHandler from './middlewares/errorMiddleware.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', router);

app.get('/', (req, res) => res.redirect('/api-docs'));
app.use(errorHandler);

const port = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(port, () => console.log(`CalAI backend listening on port ${port}`));
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
})();
