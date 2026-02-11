const { ObjectId } = require('mongodb');

function main(req, res, client) {
    const id = req.params.id;

    if (id.length !== 24) {
        return res.status(400).send({
            success: false,
            data: null,
            err: "Correct ID Required !!",
            err_id: 1000025,
        });
    }

    client.dbInstance
        .collection("movies")
        .deleteOne({ _id: new ObjectId(id) })
        .then((result) => {
            if (result.deletedCount === 0) {
                return res.status(404).send({
                    success: false,
                    data: null,
                    err: "Movie not found",
                    err_id: 1000026,
                });
            }

            const response_obj = {
                success: true,
                data: { deleted_id: id },
                err: null,
                err_id: null,
            };

            res.status(200).send(response_obj);
            return;
        })
        .catch((err) => {
            const response_obj = {
                success: false,
                data: null,
                err: err.message,
                err_id: 1000027,
            };

            res.status(400).send(response_obj);
            return;
        });
}

/*-----------------GitHub Code---------------*/

// function main(req, res, client) {

//     let id = req.params.id;

//     if(id.length != 24){
//         res.status(200).json({ msg: "Correct ID Required !!" });
//     }
//     client.dbInstance.collection('movies').deleteOne({ _id: new ObjectId(id) });
//     res.json({ message: 'Movie deleted successfully' });
// }

module.exports = {
    main: main
}