const mongoose = require('mongoose');

 async function connectToDatabase() {
    await mongoose.connect(process.env.DB_CONNECT_STRING)
}

 module.exports = connectToDatabase;

