// db.js
class Database {
  constructor() {
    if (Database.instance) {
      return Database.instance; // nếu đã có thì trả về
    }
    this.connected = false;
    Database.instance = this;   // lưu lại instance
  }

  connect() {
    if (!this.connected) {
      console.log("🔗 Kết nối DB...");
      this.connected = true;
    }
    return this.connected;
  }
}

export default Database;