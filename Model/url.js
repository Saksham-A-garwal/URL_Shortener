const mongoose = require("mongoose");

const URLSchema = new mongoose.Schema({
    ShortId : { type : String ,
        required : true , 
        unique : true,
    },
    redirectURL : {
        type : String,
        required : true,

    },
    VisitHistory : [{timestamp : {type : Number}}],
    createdBy : {type :mongoose.Schema.Types.ObjectId,ref : "User"}
}, {timestamps : true});

const URL = mongoose.model("URL" , URLSchema);

module.exports = URL ; 