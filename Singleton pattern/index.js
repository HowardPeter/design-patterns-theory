import logger from "./logger.js";
import Database from "./db.js";
import count1 from "./count1.js";
import count2 from "./count2.js";
import MongoSingleton from "./dbConnect.js";

// const db1 = new Database();
// db1.connect(); // 🔗 Kết nối DB...

// const db2 = new Database();
// db2.connect(); // Không kết nối lại

// console.log(db1 === db2); // true ✅

// count1()
// count2()

const conn1 = await MongoSingleton.getInstance() // Mongodb connected!
const conn2 = await MongoSingleton.getInstance() // Không kết nối lại

console.log(conn1 === conn2) // true