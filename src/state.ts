import { identity, type Mat2 } from "./math";

type Listener = (m: Mat2) => void;

let matrix = identity();
const listeners: Listener[] = [];

export function getMatrix() {
  return matrix;
}

export function setMatrix(m: Mat2) {
  matrix = m;
  for (const l of listeners) l(m);
}

export function subscribe(l: Listener) {
  listeners.push(l);
}
