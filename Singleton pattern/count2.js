import counter from "./counterSingleton.js";

export default function count2() {
  console.log("Count 2:", counter.count); // vẫn là 1, không phải 0
}