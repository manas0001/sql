const { Client } = require('pg');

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
        CREATE TABLE IF NOT EXISTS Students(
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            email VARCHAR(50)
        ); 
    `;

  client.query(creationQuery, (err, res) => {
    if (err) console.log(err);
    else console.log('Table created sucessfully');
  });
});

module.exports = client;
