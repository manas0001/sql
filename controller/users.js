const db = require('../utils/db-connection');

const addUser = (req, res) => {
  const { name, email } = req.body;
  const insertQuery = `INSERT INTO USERS(name, email) VALUES($1, $2) returning *`;
  db.query(insertQuery, [name, email], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: 'Something went wrong' });
    }

    console.log('Inserted user in the table', result);
    res.status(201).send(result.rows[0]);
  });
};

const getAllUser = (req, res) => {
  const getQuery = `SELECT * FROM USERS`;

  db.query(getQuery, (err, result) => {
    if (err) {
      console.log(err);
      return res.send(err);
    }
    console.log(result);
    res.send(result.rows);
  });
};

module.exports = {
  addUser,
  getAllUser,
};
