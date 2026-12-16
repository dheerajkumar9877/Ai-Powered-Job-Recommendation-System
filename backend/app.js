const express = require('express') ;

const db = require("./config/db");

const app = express();

const cors = require("cors") ;

require('dotenv').config();

app.use(cors({
    origin: "http://localhost:5173/" 
}));

app.use(express.json());

app.get("/" ,(req,res) =>{
    res.send("AI JOB Recommendation Backend Runnig")
});

const PORT = process.env.PORT ;

app.listen(PORT , () => {
    console.log("Server is running");
});