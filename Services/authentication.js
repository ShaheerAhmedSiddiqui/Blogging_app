const JWT = require("jsonwebtoken");
const secret = "blogeee123!@#";

function  createTokenForUser(user) {
    const payLoad = {
        _id: user.id,
        fullname: user.fullName,
        email: user.email,
        profileImageURL: user.profileImage,
        role: user.role
    };

    const token = JWT.sign(payLoad, secret);
    return token;
}

function validateToken(token){
    const payLoad = JWT.verify(token, secret);
    return payLoad;
}

module.exports = {
    createTokenForUser,
    validateToken 
}