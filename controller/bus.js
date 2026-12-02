const db = require('../utils/db-connection');

const addBus = (req, res) => {
  const insertQuery = `INSERT INTO BUSES (busnumber, totalseats, availableseats) VALUES ($1,$2,$3) returning *`;
  const { busNumber, totalSeats, availableSeats } = req.body;

  db.query(insertQuery, [busNumber, totalSeats, availableSeats], (err, data) => {
    if (err) {
      console.log(err);
      res.status(500).send(err);
    }
    console.log('Inserted:', data);
    res.send(data.rows[0]);
  });
};

const busWithAvailableSeats = (req, res) => {
  const { seats } = req.params;
  const getQuery = `Select * FROM BUSES where availableseats > $1`;

  db.query(getQuery, [seats], (err, data) => {
    if (err) {
      console.log(err);
      res.status(500).send(err);
    }
    console.log('Fetched:', data);
    res.send(data.rows);
  });
};

module.exports = {
  addBus,
  busWithAvailableSeats,
};
