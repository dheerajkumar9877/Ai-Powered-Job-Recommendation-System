const mysql = require("mysql2") ;

require('dotenv').config() ;

const db = mysql.createPool({
    host: process.env.DB_HOST ,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
})

db.getConnection((err , connection) => {
    if(err){
        console.log("MYSQL Side error" , err.message)
        return ;
    }
    console.log("Succsefully connected with database")

    connection.release();
})

module.exports = db ;
