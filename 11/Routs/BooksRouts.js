const express = require('express');
const router = express.Router();
const BooksController = require('../Controller/BooksController');
router.use((req, res, next) => {
    console.log("New reqwest to Books");
    console.log("Time of reqwest ",getCurrentTime());
    console.log("Type of reqwest +",req.method);
    next();
});
router.use('/', BooksController);
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('he-IL');
}
module.exports = router;