# experiment1
# 🧪 Experiment 1 — Simple Database Connection & Display

## ⚙️ Setup Instructions

### 1. Install Dependencies
Open your terminal in the project folder and run:
bash
npm install
2. Create the Database in MySQL
Open your MySQL Command Prompt or Workbench and run:

sql
Copy code
CREATE DATABASE backend_lab;
USE backend_lab;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);

INSERT INTO users (name, email) VALUES
('Aarav Mehta', 'aarav@example.com'),
('Sara Khan', 'sara@example.com'),
('Rohan Das', 'rohan@example.com');
3. Configure Database Connection
In db.js, make sure your details are correct:

js
Copy code
user: "root",
password: "",
database: "backend_lab"
4. Run the Server
bash
Copy code
node server.js
Then open your browser and go to:
👉 http://localhost:3000

You’ll see the user list displayed from your database.
