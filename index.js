const express = require('express');
const db = require('./utils/db-connection');
const studentRouter = require('./routes/studentsRoutes');
const app = express();

app.use(express.json());

app.use('/students/', studentRouter);

app.listen(3000, () => console.log('Server is running'));
