const jwt = require("jsonwebtoken")
const User = require("../models/index")

const authenticateUser = async (req, res, next) => {
    try {
        const { token } = req.cookies
        if (!token) {
            throw new Error("Token is not valid!!")
        }

        const decodedObj = await jwt.verify(token, "MyToken")

        const { _id } = decodedObj

        const user = await User.findById(_id)

        if (!user) {
            throw new Error("User Not Found")
        }

        req.user = user
        next()

    } catch (e) {
        res.status(400).send("Error " + e.message)
    }
}

module.exports = { authenticateUser }