class MongoDB {
  connect() {
    console.log("Connected to MongoDB")
  }
}

class PostgreSQL {
  connect() {
    console.log("Connected to PostgreSQL")
  }
}

export class ConnectFactory {
  static getConnection(type) {
    if (type === "mongo") return new MongoDB();
    if (type === "postgres") return new PostgreSQL();
    throw new Error("Database not supported");
  }
}