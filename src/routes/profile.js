const express = require('express');
const profilerouter = express.Router();

const {viewprofile, editprofile,changePassword} = require('../controllers/profilecontroller');
const { authenticateUser } = require('../middlewares/authenticate');

profilerouter.get('/profile/view', authenticateUser, viewprofile);
profilerouter.patch('/profile/edit', authenticateUser, editprofile);
profilerouter.patch('/profile/password', authenticateUser, changePassword);

module.exports = profilerouter;