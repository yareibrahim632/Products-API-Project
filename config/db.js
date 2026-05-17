const mongoose = require('mongoose');
const dns = require("node:dns/promises")
dns.setServers(["1.1.1.1"])

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);

        console.log('MongoDB Connected');
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;