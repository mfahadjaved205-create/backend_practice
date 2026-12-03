const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const makeAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const user = await User.findOneAndUpdate(
            { email: "fahadtest123@gmail.com" },
            { role: "admin" },
            { returnDocument: "after" }
        );

        console.log(user ? "Admin role assigned successfully!" : "User not found!");

        await mongoose.disconnect();

    } catch (error) {
        console.log(error);
    }
};

makeAdmin();