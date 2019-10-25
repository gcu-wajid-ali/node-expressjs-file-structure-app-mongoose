var mongoose = require('mongoose');

var Schema = mongoose.Schema;

var UserSchema = new Schema({
    userName: {type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true},
});


// Export the model
module.exports = mongoose.model('SignUpUser', UserSchema);