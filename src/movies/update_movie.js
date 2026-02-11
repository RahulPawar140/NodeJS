function main(req, res, client) {
    const filter = { name: "Harry Potter and the Order of the Phoenix" };
    const update = { $set: { name: "neeraj" } };

    client.dbInstance
        .collection("movies")
        .updateOne(filter, update)
        .then((result) => {
            if (result.matchedCount === 0) {
                return res.status(404).send({
                    success: false,
                    data: null,
                    err: "Movie not found",
                    err_id: 1000009,
                });
            }

            const response_obj = {
                success: true,
                data: {
                    matchedCount: result.matchedCount,
                    modifiedCount: result.modifiedCount,
                },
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
                err_id: 1000031,
            };

            res.status(400).send(response_obj);
            return;
        });
}


/*--------------------Github Code-------------*/

// function main(req, res, client) {

//     client.dbInstance.collection('movies').updateOne({ name: "Harry Potter and the Order of the Phoenix" }, { $set: { name: "neeraj" } });
//     res.json({ "message": "Updated data successfully" });
// }

module.exports = {
    main: main
}