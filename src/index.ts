import "./style.css";
import { render } from "./render";
import { setupCanvas } from "./canvas";
import { getMatrix, setMatrix, subscribe } from "./state";
import { initMatrixInput, syncInputs } from "./matrix-input";

const canvas = document.getElementById("my-canvas") as HTMLCanvasElement;
const ctx = setupCanvas(canvas, (ctx) => render(ctx, getMatrix()));

subscribe((mat) => render(ctx, mat));
subscribe(syncInputs);
initMatrixInput();

setMatrix(getMatrix());
