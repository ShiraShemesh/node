const express = require('express');
const app = express();
const BooksRouts = require('./Routs/BooksRouts');
const AutherRouts = require('./Routs/AutherRouts');

const PORT = 3000;
app.use(express.json());

app.use('/Books', BooksRouts);
app.use('/Auther', AutherRouts);

app.listen(PORT, (error) => {
    if (!error)
        console.log("Server is Successfully Running on http://localhost:3000/");
    else
        console.log("Error occurred", error);
});