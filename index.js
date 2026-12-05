import express from 'express'
import router from './route.js'

const app = express()

const PORT = 3000

// A simple route
app.get('/', (req, res) => {
    res.send('Hello ! ')
})

app.use('/user', router)

// app.get('/user/:username', usernameController)
// app.get('/search', searchController)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})