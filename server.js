const app = require("./app");
const config = require("./app/config");
const { connectDB } = require("./app/utils/mongodb.util");

async function startServer() {
    try {
        await connectDB(config.db.uri);

        console.log("MongoDB Connected");

        app.listen(config.app.port, () => {
            console.log(`Server is running on port ${config.app.port}`);
        });

    } catch (error) {
        console.error("Cannot connect to MongoDB", error);
        process.exit();
    }
}

startServer();