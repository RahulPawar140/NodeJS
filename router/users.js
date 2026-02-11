module.exports = function (app, client) {
    
    let currPath = "/users";

    // Get URLs
    // URL: /users/api/v1/get_user/:id

    // URL: /users/get_user/:id
    app.get(currPath + "/get_user/:id", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/users/get_user.js");
        /* or can use require('/../src/users/get_users.js') */
        urlLogicOBJ.main(req, res, client);

    });

    // URL: /users/api/v1/get_user_list
    app.get(currPath + "/get_user_list", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/users/get_user_list.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /users/create_user
    app.post(currPath + "/create_user", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/users/create_user.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /users/update_user/
    app.put(currPath + "/update_user", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/users/update_user.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /users/delete_user/:id
    app.delete(currPath + "/delete_user/:id", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/users/delete_user.js");
        urlLogicOBJ.main(req, res, client);
    });
};