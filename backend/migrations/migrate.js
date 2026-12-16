const db = require("../config/db");
const fs = require("fs");
const path = require("path");

async function migrate() {
    try {
        const sql = fs.readFileSync(
            path.join(__dirname, "001_create_users.sql"),
            "utf8"
        );

        await db.promise().query(sql);

        console.log("Migration completed successfully!");

        process.exit(0);

    } catch (error) {
        console.log("Migration failed:", error);
        process.exit(1);
    }
}

migrate();