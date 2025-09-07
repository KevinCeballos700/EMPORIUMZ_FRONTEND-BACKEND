// models/User.js
const mongoose = require('../db');
const UserSchema = new mongoose.Schema({
  fullName:  { type:String, required:true },
  contact:   { type:String, required:true, unique:true },
  password:  { type:String, required:true },
  role:      { type:String, enum:['user','admin'], default:'user' },
  createdAt: { type:Date, default:Date.now }
});
module.exports = mongoose.model('User', UserSchema);
