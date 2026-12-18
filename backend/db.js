
const mysql = require("mysql2");

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
db.getConnection((err, connection) => {
    if (err) {
        console.log("Database connection failed:", err.message);
        return;
    }

    console.log("MySQL Connected Successfully!");
    console.log("DB_NAME:", process.env.DB_NAME);

    connection.query("SELECT DATABASE() AS db", (err, result) => {
        if (err) {
            console.log("Database check failed:", err.message);
        } else {
            console.log("Selected Database:", result[0].db);
        }

        connection.release();
    });
});

module.exports = db;




