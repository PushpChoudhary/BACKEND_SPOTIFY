const userModel = require('../model/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
async function register(req, res) {

    const { username, email, password , role} = req.body
    
    const isUserExist = await userModel.findOne({ $or: [{ email }, { username }] })
    if (isUserExist) {
        return res.status(400).json({ message: 'User already exists' })
    }
    
    const hashedPassword = await bcrypt.hash(password, 10)
    const user= await userModel.create({ username, email, password: hashedPassword , role})

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET)
    res.cookie('token', token)

    res.status(201).json({ message: 'User created successfully', user })

}

async function login(req, res) {
    const { username, email, password } = req.body
    const user = await userModel.findOne({ $or: [{ email }, { username }] })
    if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid credentials' })
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET)
    res.cookie('token', token)
    res.status(200).json({ message: 'Login successful', user })
}
module.exports = {register, login   }