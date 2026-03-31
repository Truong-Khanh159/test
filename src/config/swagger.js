import dotenv from 'dotenv';
import swaggerJSDoc from 'swagger-jsdoc';

dotenv.config();

const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'CalAI Backend (Health & Nutrition System)',
    version: '1.0.0',
    description: 'API documentation for the CalAI Health & Nutrition backend',
  },
  servers: [{ url: 'http://localhost:' + (process.env.PORT || 4000) + '/api', description: 'Local server' }],
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js', './src/controllers/*.js'],
};

export default swaggerJSDoc(options);
