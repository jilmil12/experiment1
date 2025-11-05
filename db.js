import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",          // same user as in MySQL prompt
  password: "root123",          // or your MySQL password
  database: "backend_lab"
});

connection.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed: " + err.stack);
    return;
  }
  console.log("✅ Connected to MySQL database!");
});

export default connection;
