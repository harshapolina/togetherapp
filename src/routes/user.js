const express = require("express")
const userRouter = express.Router()

const { getConnections, getReceivedRequests, getFeed } = require("../controllers")
const { authenticateUser } = require("../middleware")

userRouter.get("/user/connections", authenticateUser, getConnections)
userRouter.get("/user/received", authenticateUser, getReceivedRequests)
userRouter.get("/user/feed", authenticateUser, getFeed)

module.exports = userRouter