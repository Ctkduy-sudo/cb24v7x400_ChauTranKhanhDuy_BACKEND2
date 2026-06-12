const { MongoClient } = require("mongodb");

let client;

const connectDB = async (uri) => {
  client = new MongoClient(uri);
  await client.connect();
  return client;
};

module.exports = { connectDB };