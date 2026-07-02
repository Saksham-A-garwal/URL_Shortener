const express = require("express");
const Router = express.Router();
const {handleCreateShortIdUrl , handleGetShortId , handleAnalyticsByshortId} = require("../Controller/url.js")

Router.post("/" , handleCreateShortIdUrl);
Router.get("/:shortId" , handleGetShortId);
Router.get("/analytics/:shortid" , handleAnalyticsByshortId);

module.exports = Router;