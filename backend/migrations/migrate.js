
const db = require("../config/db");
const fs = require("fs");
const path = require("path");

async function migrate() {
    try {
        const files = fs.readdirSync(__dirname)
            .filter(file => file.endsWith(".sql"))
            .sort();

        for (const file of files) {
            console.log("Running:", file);

            const sql = fs.readFileSync(
                path.join(__dirname, file),
                "utf8"
            );

            await db.promise().query(sql);

            console.log(file, "completed successfully!");
        }

        console.log("All migrations completed!");

        process.exit(0);

    } catch (error) {
        console.log("Migration failed:", error);
        process.exit(1);
    }
}

migrate();
