// logger.js
class Logger {
  info(msg) { console.log("[INFO]", msg); }
  error(msg) { console.error("[ERROR]", msg); }
}

// Export luôn 1 instance
const logger = new Logger();
export default logger;
