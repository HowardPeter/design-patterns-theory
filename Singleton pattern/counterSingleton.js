class Counter {
  constructor() {
    if (Counter.instance) {
      return Counter.instance;
    }
    this.count = 0;
    Counter.instance = this;
  }

  inc() { this.count++; }
}

const counter = new Counter()
export default counter