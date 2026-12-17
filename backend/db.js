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



