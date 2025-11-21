// db.js

//1.0.1 No me acuerdo que hace este archivo 1.0.1
import mysql from 'mysql2';

export const connection = mysql.createConnection({
  host: 'localhost',
  user: 'manu',
  password: '1234',
  database: 'yack3_db'
});

connection.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    return;
  }
  console.log('Conectado a la DB');
});
