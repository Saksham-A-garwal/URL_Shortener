const express = require("express");
const Router = express.Router();
const URL = require("../Model/url.js")
const {handleSignUp , handleLogin} = require("../Controller/user.js");
const { restrictto } = require("../Middleware/auth.js");

Router.get("/" ,restrictto(["NORMAL" , "ADMIN"]) ,async (req , res) => {
    const id = req.user?._id;
    const url = await URL.find({createdBy : id});
    return res.render('Home' , {url : url});
});

Router.get("/admin" , restrictto(["ADMIN"]) ,async (req , res) => {
    const id = req.user?._id;
    const url = await URL.find({});
    return res.render('Home' , {url : url});
});

Router.get("/signup" , handleSignUp);

Router.get("/login" , handleLogin);

module.exports = Router;