var SignUpUser = require('../models/users');

//Simple version, without validation or sanitation
exports.test = function (req, res) {
    res.json({mess:'Greetings from the Test controller!'});
};


exports.user_create = function (req, res) {
    var newUser = new SignUpUser (
        {
            userName: req.body.username,
            email: req.body.email,          
            password: req.body.password,
        }
    );

    newUser.save(function (err) {
        if (err) {
            res.send(err);

        }
        else  res.send('User Created successfully')
    })
};

exports.findAllUsers = function (req, res) {

    SignUpUser.find({}, function(err, users) {
        res.send(users)
     });        

};