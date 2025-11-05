import express from "express";
import connection from "./db.js";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  connection.query("SELECT * FROM users", (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send("Database query failed");
    } else {
      let html = `
        <h2 style="text-align:center;">User List</h2>
        <table border="1" style="margin:auto; border-collapse:collapse;">
          <tr><th>ID</th><th>Name</th><th>Email</th></tr>`;
      results.forEach((user) => {
        html += `<tr><td>${user.id}</td><td>${user.name}</td><td>${user.email}</td></tr>`;
      });
      html += "</table>";
      res.send(html);
    }
  });
});

app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
