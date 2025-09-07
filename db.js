// db.js
require('dotenv').config();
const mongoose = require('mongoose');
mongoose
  .connect(process.env.MONGODB_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(() => console.log('✔️ MongoDB conectado'))
  .catch(err => console.error('❌ Error MongoDB', err));
module.exports = mongoose;
