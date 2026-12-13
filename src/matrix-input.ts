import type { Mat2 } from "./math";
import { getMatrix, setMatrix } from "./state";

export function syncInputs(m: Mat2) {
  for (const input of inputs) {
    if (input === document.activeElement) {
      continue;
    }
    const key = input.dataset.key as keyof Mat2;
    input.value = m[key].toFixed(2);
  }
}

export function initMatrixInput() {
  panel?.addEventListener("input", (event) => {
    const input = event.target as HTMLInputElement;
    const key = input.dataset.key as keyof Mat2;
    const v = parseFloat(input.value);

    const isInvalid = Number.isNaN(v);
    input.classList.toggle("invalid", isInvalid);
    if (isInvalid) {
      return;
    }

    setMatrix({ ...getMatrix(), [key]: v });
  });

  panel?.addEventListener("focusout", (event) => {
    const input = event.target as HTMLInputElement;
    const key = input.dataset.key as keyof Mat2;

    input.classList.remove("invalid");
    input.value = getMatrix()[key].toFixed(2);
  });
}

const inputs = document.querySelectorAll<HTMLInputElement>("#matrix-panel input");
const panel = document.querySelector<HTMLDivElement>("#matrix-panel");
