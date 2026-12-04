import { availableParallelism, cpus, totalmem } from "node:os";

console.log(JSON.stringify({
  processador: cpus()[0]?.model,
  threads: availableParallelism(),
  memoriaGiB: Math.round(totalmem() / 2 ** 30),
  arquitetura: process.arch,
  node: process.version,
}));
