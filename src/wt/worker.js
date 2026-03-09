import { parentPort, workerData } from 'worker_threads';

const { chunk, length } = workerData;
const arr = chunk.slice(0, length);
const sorted = arr.sort((a, b) => a - b);
parentPort.postMessage(sorted);
