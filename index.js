const express = require('express');
const { Client } = require('pg');

const app = express();

const client = new Client({
  host: 'localhost',
  user: 'postgres',
  password: '123',
  database: 'db',
  port: 5432,
});

client.connect(err => {
  if (err) {
    console.log(err);
    return;
  }

  console.log('Connection has been created');

  const creationQuery = `
    create table if not exists users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20)
    )
    `;

  client.query(creationQuery, (err, res) => {
    if (err) console.log(err);
    else console.log('Table created sucessfully');
  });
});

app.listen(3000, () => console.log('Server is running'));
