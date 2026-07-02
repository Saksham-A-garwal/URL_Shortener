const mongoose = require("mongoose");

const ConnectDb = async (url) => {
    return mongoose.connect(url);
};

module.exports = {ConnectDb};