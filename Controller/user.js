const User = require("../Model/user.js")
const {v4 : uuidV4} = require("uuid");
const {setUser} = require("../service/Auth.js");
const handleSignUp = async (req,res) => {
    return res.render("SignUp");
};

const handleCreateNewUser = async (req,res) => {
    const body = req.body;
    if(!body || !body.name || !body.email || !body.password)  return res.status(401).json({"status" : " All fields Required"});
    const result = await User.create({
        Name : body.name,
        Email : body.email,
        Password : body.password,
    })
    return res.redirect("/");
}

const handleLogin = async (req,res) => {
    return res.render("login");
}

const handleCheckLogin = async (req,res) => {
    const {email , password} = req.body;
    const result = await User.findOne({ Email: email, Password: password });
    if(!result) return res.render('login',{error : "Enter Correct Email/Password"});
    const token = setUser(result);
    res.cookie("uuid",token);
    return res.redirect("/");
}

module.exports = {handleSignUp , handleCreateNewUser , handleLogin , handleCheckLogin};