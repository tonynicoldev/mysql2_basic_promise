const express = require('express');
const app = express();
const mysql = require('mysql2/promise'); // Load the promise lib

const PORT = 3000;

let connection;
let connectionStr = {
  host: 'localhost',
  user: 'root',       // Remember to create a user for your database
  password: 'root',
  database: 'people_db'
}

async function start() {
  try {
    connection = await mysql.createConnection(connectionStr);
    const dbName = connection.config.database;
    console.log(`Connected to MySQL server "${dbName}" database`); // Assure the user of the connection
    app.listen(PORT, () => console.log(`App server listening on port ${PORT}`)); // Database up so start server
  } catch (error) {
    console.error('Connection error:', error.code);
  }
}

start(); // Connect to db then start http server


// The make the callback an async function so we can use await
app.get('/people', async (req, res) => {
  let sql = `select *  from person`;
  if (req.query.lastName)
    sql += ` where last_name = '${req.query.lastName}'`;

  try {
    const [result] = await connection.execute(sql); // connection.execute returns a promise
    res.json(result);                // Resolved successfully so send the promise success value
  } catch (err) {                    // Resolved to a failure
    res.status(500).send(err);       // Send the promise failed value. Wouldn't normally pass this much info to a user. Ok for testing
  }
})

app.get('/person/:id', async (req, res) => {
  const id = Number(req.params.id);
  const sql = `select * from person where id = ${id}`;

  try {
    const [result] = await connection.execute(sql); // connection.execute returns a promise
    res.json(result);                // Resolved successfully so send the promise success value
  } catch (err) {                    // Resolved to a failure
    res.status(500).send(err);       // Send the promise failed value. Wouldn't normally pass this much info to a user. Ok for testing
  }
})




