const express = require('express');
const router = express.Router();
const AutherController = require('../Controller/AutherController');
router.use((req, res, next) => {
    console.log("New reqwest to Auther");
    console.log("Time of reqwest ",getCurrentTime());
    console.log("Type of reqwest +",req.method);
    next();
});
router.use('/',AutherController);
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('he-IL');
}
module.exports = router;