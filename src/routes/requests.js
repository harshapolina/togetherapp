const express = require("express")
const requestRouter = express.Router()

const { sendInterested, sendIgnored, acceptRequest, rejectRequest } = require("../controllers")
const { authenticateUser } = require("../middleware")

requestRouter.post("/request/send/interested/:userId", authenticateUser, sendInterested)
requestRouter.post("/request/send/ignored/:userId", authenticateUser, sendIgnored)
requestRouter.post("/request/send/accepted/:requestId", authenticateUser, acceptRequest)
requestRouter.post("/request/send/rejected/:requestId", authenticateUser, rejectRequest)

module.exports = requestRouter