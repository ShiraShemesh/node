const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ProducersSchema = new Schema({
    name: {
        type: String
    },
    email:{
    type: String
},
    phoneNumber: {
    type: Number
}
    , description: {
    type: String
}
});

module.exports = mongoose.model('Producers', ProducersSchema);