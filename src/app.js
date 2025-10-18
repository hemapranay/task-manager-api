// src/app.js
const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middlewares/errorMiddleware');

const app = express();

// middleware
app.use(express.json());

// routes
app.use('/api/tasks', taskRoutes);

// health
app.get('/', (req, res) => res.send('Task Manager API is running'));

// error handler
app.use(errorHandler);

module.exports = app;
