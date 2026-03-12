const express=require('express')

const  register  = require('../controller/auth.controller')

const router = express.Router()
router.post("/register", register.register)
router.post("/login", register.login) 

module.exports =router 