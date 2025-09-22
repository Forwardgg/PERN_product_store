import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json());
app.use(cors());
app.use(helmet()); // security middleware - sets various http headers
app.use(morgan("dev")); // logs the req

app.get("/test", (req, res) =>{
    res.send("hello from test route");
})

app.listen(PORT, () => {
    console.log("server runnning on PORT " + PORT);
});