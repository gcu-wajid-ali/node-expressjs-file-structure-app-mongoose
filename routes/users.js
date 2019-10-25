var express = require('express');
var router = express.Router();

// Require the controllers WHICH WE DID NOT CREATE YET!!
var user_controller = require('../controllers/users');


// a simple test url to check that all of our files are communicating correctly.
router.get('/', user_controller.test);

router.post('/createUser', user_controller.user_create);

router.get('/listUsers', user_controller.findAllUsers);


module.exports = router;