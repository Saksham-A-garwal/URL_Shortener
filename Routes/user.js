const express = require("express");
const Router = express.Router();
const {handleCreateNewUser , handleCheckLogin} = require("../Controller/user.js")

Router.post("/signup" , handleCreateNewUser);
Router.post("/login" , handleCheckLogin)
module.exports = Router;
