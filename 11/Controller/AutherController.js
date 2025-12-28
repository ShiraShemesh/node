const express = require('express');
const router = express();
const Authors = [
    {
        "id": 1,
        "name": "Menoha Foks",
        "born": "1975"

    },
    {
        "id": 2,
        "name": "J.K. Rowling",
        "born": "1965"

    },
    {
        "id": 3,
        "name": "J.R.R. Tolkien",
        "born": "1892"

    },
    {
        "id": 4,
        "name": "J.D. Salinger",
        "born": "1919"

    }

];
router.get('/', (req, res) => {
    res.status(200).json(Authors);
});
router.get('/:id', (req, res) => {
    res.status(200);
    const a = Authors.find(author => author.id === parseInt(req.params.id));
    if(!a)
        res.status(400).send("auther not found");
    res.send(a);
});
router.post('/', (req, res) => {
    if(typeof(req)!=typeof(Author))
        res.status(400).send("type not match")
    const newAuthors = {
        "id": Authors.length + 1,
        "name": req.body.name,
        "born": req.body.born
    }
    Books.push(newAuthors);
    res.send({ message: 'Authors added successfully', Books });
});

router.put('/:id', (req, res) => {
    const a = Authors.find(a => a.id === parseInt(req.params.id));
    if (a) {
        a.name = req.body.name;
        a.born = req.body.born;
        res.send({ message: 'Authors updated successfully', book });
    }
    else {
        res.status(404).send({ message: 'Authors not found' });
    }
});
router.delete('/:id', (req, res) => {
    const a = Authors.find(a => a.id === parseInt(req.params.id));
    if (a) {
        const index = Authors.indexOf(a);
        Authors.splice(index, 1);
        res.send({ message: 'Authors deleted successfully' });
    }
    else {
        res.status(404).send({ message: 'Authors not found' });
    }
});
module.exports = router;