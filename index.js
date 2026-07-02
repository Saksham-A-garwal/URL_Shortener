const express = require("express");
const app = express();
const path = require("path");
const cookieparser = require("cookie-parser");
const PORT = 8001 ;
const {ConnectDb} = require("./connection");
const URLRoute = require("./Routes/url.js");
const StaticRoute = require("./Routes/staticRoute.js");
const user = require("./Routes/user.js")
const {CheckforAuthentication ,restrictto} = require("./Middleware/auth.js");

ConnectDb("mongodb://127.0.0.1:27017/url-shortener")
    .then(() => console.log("MongoDB Connected"))
    .catch( (err) => console.log("Error Ocuured while Connecting to DB",err));

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname,"./views"));


app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieparser());
app.use(CheckforAuthentication);
app.use("/" , StaticRoute);
app.use("/url" ,restrictto(["NORMAL" , "ADMIN"]), URLRoute);
app.use("/user" , user);
app.listen(PORT , () => console.log("Server Started At Port", PORT));