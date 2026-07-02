const jwt = require("jsonwebtoken");
const SecretKey = "Saksham@2905&61*9-"

const setUser = (user) => {
    return jwt.sign({
        id : user._id,
        email : user.Email,
        role : user.Role
    } , SecretKey)
}
const getUser = (token) => {
    if(!token) return null;
    return jwt.verify(token , SecretKey);
}


module.exports = {setUser , getUser};