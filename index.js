import express from 'express'

const app = express()

const PORT = 3000

app.get('/', (req, res) => {
    console.log('Middle')
    res.send('Hello')
})

app.get('/error', () => {
    throw new Error('This is test error')
})


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})