import express from "express"
import Napoli from "./Napoli.js"

const app = express();
const port = 3000;




app.get(`/`, (req, res) => {
    res.send(`Questo è il Server che ospita il mio Blog dedicato al Napoli Calcio`)
})


app.get(`/bacheca`, (req, res) => {
    res.json(
        {
         conteggio : Napoli.length,
         Napoli : Napoli 
        }
    )
})


app.listen(port, () => {
    console.log(`questa è la mia porta d'accesso ${port}`)
})