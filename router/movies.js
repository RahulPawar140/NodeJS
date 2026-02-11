module.exports = function(app, client){
    let currPath = "/movies";

    // Post URLs
    // URL: /movies/create_movie
    app.post(currPath + "/create_movie", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/movies/create_movie.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /movies/get_movie/:id
    app.get(currPath + "/get_movie/:id", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/movies/get_movie.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /movies/get_movie_list
    app.get(currPath + "/get_movie_list", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/movies/get_movie_list.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /movies/delete_movie/:id
    app.delete(currPath + "/delete_movie/:id", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/movies/delete_movie.js");
        urlLogicOBJ.main(req, res, client);
    });

    // URL: /movies/update_movie/
    app.put(currPath + "/update_movie/", function(req, res){

        let urlLogicOBJ = require(__dirname + "/../src/movies/update_movie.js");
        urlLogicOBJ.main(req, res, client);
    });
}