const db = require('../utils/db-connection');

const addEntries = (req, res) => {
  const { name, email } = req.body;

  const insertQuery = `INSERT INTO STUDENTS (name, email) VALUES ($1,$2) returning *`;

  db.query(insertQuery, [name, email], (err, result) => {
    if (err) {
      return console.log(err);
    }
    console.log('Inserted user Id:', result);
    res.send(result.rows[0]);
  });
};

const updateById = (req, res) => {
  const id = req.params.id;
  const { name } = req.body;

  const updateQuery = `UPDATE STUDENTS set name = $1 where id = $2 returning *`;

  db.query(updateQuery, [name, id], (err, result) => {
    if (err) {
      console.log(err);

      res.status(500).json({ message: err.message });
    }

    if (result.rowCount === 0) {
      console.log('No Student found with that ID.');
      return res.status(404).json({ message: 'No student found with ID:' + id });
    }

    console.log(result.rows[0]);
    res.send(result.rows[0]);
  });
};

const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const delQuery = `DELETE FROM STUDENTS WHERE ID = $1 returning *`;
    const result = await db.query(delQuery, [id]);
    // if((await result).rowCount )
    if (result.rowCount === 0) {
      console.log(`Student with ID: ${id} not found`);
      return res.status(404).json({ message: `Student with ID: ${id} not found` });
    }
    const student = result.rows[0];
    console.log(`Student deleted Successfully:`, student);
    res.status(200).json(student);
  } catch (error) {
    console.log(error);
    res.send(500).json({ message: error.message });
  }
};

module.exports = {
  addEntries,
  updateById,
  deleteUserById,
};
