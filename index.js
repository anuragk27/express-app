import express from 'express'
import router from './route.js'

const app = express()

const PORT = 3000

// A simple route
// app.get('/', (req, res) => {
//     res.send('Hello ! ')
// })

// app.use('/user', router)



// Middlewares

// 1. BASIC MIDDLEWARE (GLOBAL)
app.use((req,res,next) => {
    console.log('A new request received at'+Date.now())
    next()
})

app.get('/',(req,res) =>{
    res.send('Hello! Express')
})


// 2. MIDDLEWARE FOR INDIVIDUAL ROUTE
app.use('/welcome',(req,res,next) => {
    console.log('A new request received at'+Date.now())
    next()
})

app.get('/welcome',(req,res) =>{
    res.send('Welcome to Express')
})


// app.get('/user/:username', usernameController)
// app.get('/search', searchController)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})