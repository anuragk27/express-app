import express from 'express'

const app = express()

const PORT = 3000

// Serving static files 
app.use(express.static("public"));


//Set EJS as template engine
app.set("view engine","ejs");

app.get("/",(req,res) =>{
    const user = {
        name : "Anurag",
        age : 25
    };

    res.render("home",{user});
})

app.get("/students", (req, res) => {

    const students = [
        "Anurag",
        "Rahul",
        "Aman"
    ];

    res.render("students", { students });

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})