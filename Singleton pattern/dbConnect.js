// mongo.js
import mongoose from "mongoose";

class MongoSingleton {
  static instance = null;
  static connecting = null;

  static async getInstance() {
    if (MongoSingleton.instance) return MongoSingleton.instance;

    if (!MongoSingleton.connecting) {
      MongoSingleton.connecting = mongoose.connect("mongodb://localhost:27017/mydb")
        .then((conn) => {
          MongoSingleton.instance = conn;
          console.log("Mongodb connected!")
          return conn;
        });
    }

    return MongoSingleton.connecting;
  }
}

export default MongoSingleton;