const express = require('express');
const router = express.Router();

const Books = [
    { "id": 1, "name": "DinaDei", "matchForAge": "10-12" },
    { "id": 2, "name": "Harry Potter", "matchForAge": "10-14" },
    { "id": 3, "name": "The Hobbit", "matchForAge": "12-16" },
    { "id": 4, "name": "The Catcher in the Rye", "matchForAge": "15-18" }
];

router.get('/', (req, res) => {
    res.status(200).json(Books);
});

router.get('/:id', (req, res) => {
    const b = Books.find(book => book.id === parseInt(req.params.id));
    if (!b) return res.status(404).send("book not found");
    res.send(b);
});

router.post('/', (req, res) => {
    const newBook = {
        "id": Books.length + 1,
        "name": req.body.name,
        "matchForAge": req.body.matchForAge
    };
    Books.push(newBook);
    res.status(201).send({ message: 'Book added successfully', Books });
});

router.put('/:id', (req, res) => {
    const book = Books.find(book => book.id === parseInt(req.params.id));
    if (book) {
        book.name = req.body.name;
        book.matchForAge = req.body.matchForAge;
        res.send({ message: 'Book updated successfully', book });
    } else {
        res.status(404).send({ message: 'Book not found' });
    }
});
const securityCheck = ((req, res, next) => {
 const num = Math.floor(Math.random() * 11);
    console.log(num);
    if(num==9)
        res.status(401).send("not security");
    else
        next();
});
router.delete('/:id',securityCheck, (req, res) => {
    const index = Books.findIndex(book => book.id === parseInt(req.params.id));
    if (index !== -1) {
        Books.splice(index, 1);
        res.send({ message: 'Book deleted successfully' });
    } else {
        res.status(404).send({ message: 'Book not found' });
    }
});

module.exports = router;