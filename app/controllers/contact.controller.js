exports.findAll = (req, res) => {
    res.send([
        {
            name: "Nguyen Van An",
            phone: "0823756986",
        },
    ]);
};

exports.create = (req, res) => {
    res.send({
        message: "create handler",
    });
};

exports.deleteAll = (req, res) => {
    res.send({
        message: "delete all handler",
    });
};

exports.findFavorite = (req, res) => {
    res.send({
        message: "favorite contacts",
    });
};

exports.findOne = (req, res) => {
    res.send({
        message: "find one contact",
    });
};

exports.update = (req, res) => {
    res.send({
        message: "update contact",
    });
};

exports.delete = (req, res) => {
    res.send({
        message: "delete contact",
    });
};