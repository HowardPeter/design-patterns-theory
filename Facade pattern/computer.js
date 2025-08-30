class CPU { start() { console.log("CPU started"); } }
class Memory { load() { console.log("Memory loaded"); } }
class Disk { read() { console.log("Disk read"); } }

export class ComputerFacade {
  constructor() {
    this.cpu = new CPU();
    this.memory = new Memory();
    this.disk = new Disk();
  }
  start() {
    this.cpu.start();
    this.memory.load();
    this.disk.read();
  }
}