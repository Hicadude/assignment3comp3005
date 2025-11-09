
//my express middleware that interacts with the database
const express = require('express')
const pool = require('./db')
const port = 6767

const app = express()
app.use(express.json())

//all of my functions
async function getAllStudents(req, res) {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY student_id ASC;');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
}

async function addStudent(req, res) {
  try {
    const { first_name, last_name, email, enrollment_date } = req.body;
    const result = await pool.query(
      'INSERT INTO students (first_name, last_name, email, enrollment_date) VALUES ($1, $2, $3, $4) RETURNING *;',
      [first_name, last_name, email, enrollment_date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
}

async function updateStudentEmail(req, res) {
  try {
    const { id } = req.params;
    const { new_email } = req.body;
    const result = await pool.query(
      'UPDATE students SET email = $1 WHERE student_id = $2 RETURNING *;',
      [new_email, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
}

async function deleteStudent(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM students WHERE student_id = $1 RETURNING *;', [id]);
    if (result.rowCount === 0) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json({ message: `Deleted student ID ${id}` });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
}
//my routes
app.get('/students', getAllStudents);
app.post('/students', addStudent);
app.put('/students/:id/email', updateStudentEmail);
app.delete('/students/:id', deleteStudent);

app.get('/', (req, res) => { res.sendStatus(200)})

app.listen(port, () => console.log('server started on port: ${port}'))