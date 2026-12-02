const express = require('express');
const db = require('./utils/db-connection');
const studentRouter = require('./routes/studentsRoutes');
const usersRouter = require('./routes/users');
const busRouter = require('./routes/bus');
const app = express();

app.use(express.json());

app.use('/students/', studentRouter);
app.use('/users/', usersRouter);
app.use('/buses', busRouter);

app.listen(3000, () => console.log('Server is running'));
