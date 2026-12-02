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
        
        CREATE TABLE IF NOT EXISTS Users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            email VARCHAR(50)
        );

        CREATE TABLE IF NOT EXISTS Buses(
            id SERIAL PRIMARY KEY,
            busNumber VARCHAR(20),
            totalseats INT,
            availableSeats INT
        );

        CREATE TABLE IF NOT EXISTS Bookings(
            id SERIAL PRIMARY KEY,
            seatNumber INT
        );

        CREATE TABLE IF NOT EXISTS Payments(
            id SERIAL PRIMARY KEY,
            amountPaid DECIMAL(10,2),
            paymentStatus VARCHAR(20)
        );
    `;

  client.query(creationQuery, (err, res) => {
    if (err) console.log(err);
    else console.log('Table created sucessfully');
  });
});

module.exports = client;
