import express, { urlencoded } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import names from './routes/nameRouter.js'
import handleError from './middleware/error.js'

dotenv.config();

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())

app.use('/api/names', names)
app.use(handleError)

const startServer = async () => {
    await connectDB();
    const port = process.env.PORT || 3000;

    app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    })
}

startServer();