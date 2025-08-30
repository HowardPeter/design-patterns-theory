import counter from "./counterSingleton.js";

export default function count1() {
  counter.inc()
  console.log("Count 1: ", counter.count); // 1
}