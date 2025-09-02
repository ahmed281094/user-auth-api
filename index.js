import dotenv from "dotenv"
import express from "express"
import bootstrap from "./src/app.controller.js"
import path from "path"

dotenv.config({path:path.resolve("config/.env")})

const app = express()
const port = process.env.PORT

bootstrap(app,express)

app.listen(port, () => console.log(`app listening on port ${port}!`))