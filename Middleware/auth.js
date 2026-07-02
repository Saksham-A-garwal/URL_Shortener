const { getUser} = require("../service/Auth");


const CheckforAuthentication = (req,res,next) => {
    const token = req.cookies.uuid;
    req.user = null;
    if(!token) return next();

    const user = getUser(token);
    req.user = user;

   return next();
}

const restrictto = (roles) => {
    return (req,res,next) => {
        const user = req.user;

        if(!user) return res.redirect("/login");
        console.log(user)
        if(!roles.includes(req.user.role)) return res.json({msg : "UnAuthorised"})
        
        next();
    }
}


module.exports = {CheckforAuthentication , restrictto };