import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import errorHandling from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";
import userRoutes from "./routes/userRoutes.js";
import { createUser } from "./controllers/userController.js";



dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

// Routes

app.use("/api", userRoutes);

// error Handling
app.use(errorHandling);

// creating table
createUserTable();

// testing postgres

app.get("/", async (req, res) => {
    console.log("start")
    const result = await pool.query("SELECT current_database()");
    console.log("end");
    res.send(`The Database Name is : ${result.rows[0].current_database}`)
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});