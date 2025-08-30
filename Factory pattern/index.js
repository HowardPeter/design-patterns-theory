// DB connect - Before
import { MongoDB, PostgresDB } from "./db-before.js";

const dbType = "mongo"
let dbBefore;
if (dbType === "mongo") {
  dbBefore = new MongoDB();
} else if (dbType === "postgres") {
  dbBefore = new PostgresDB();
}
dbBefore.connect(); // Connected to MongoDB

// DB connect - After
import { ConnectFactory } from "./db-after.js";

const dbAfter = ConnectFactory.getConnection("mongo")
dbAfter.connect(); // Connected to MongoDB

// Middleware - Before
import { validateEmail, validatePhone } from "./middleware-before.js";

app.post("/register", (req, res) => {
  const { email, phone } = req.body;

  // Phải gọi từng API một
  if (!validateEmail(email)) return res.status(400).send("Invalid email");
  if (!validatePhone(phone)) return res.status(400).send("Invalid phone");

  res.send("Registered");
});

// Middleware - After
import validatorFactory from "./middleware-after.js";

app.post("/register", (req, res) => {
  const { email, phone } = req.body;

  // Chỉ cần gọi 1 API duy nhất
  const emailValidator = validatorFactory("email");
  const phoneValidator = validatorFactory("phone");

  if (!emailValidator(email)) return res.status(400).send("Invalid email");
  if (!phoneValidator(phone)) return res.status(400).send("Invalid phone");

  res.send("Registered");
});