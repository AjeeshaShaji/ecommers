import express from "express";
import env from "dotenv";
import connection from "./connection.js";
import router from "./router.js";
import path from "path";
import { fileURLToPath } from "url";


env.config();


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(express.static("../clientside"));


app.use("/", router)

const __filename = fileURLToPath(import.meta.url)

const __dirname = path.dirname(__filename)


router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../clientside/login.html"))
})


connection().then(() => {
    app.listen(process.env.Port, () => {
        console.log("server is now running at http://localhost:3002");
    })
}).catch((error) => {
    console.log(error)
})