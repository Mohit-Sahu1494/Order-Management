import dotenv from "dotenv"
dotenv.config({
    path:"./env",
})

const config={
    PORT:process.env.PORT,
    DB_URL:process.env.DB_URL,
    DB_NAME:process.env.DB_NAME
}
export default config
