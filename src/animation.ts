import { lerpMat, type Mat2 } from "./math";
import { setMatrix } from "./state";

let frameId: number | null = null; // 진행 중인 애니메이션 번호
let target: Mat2 | null = null; // 진행 중인 애니메이션의 목표 행렬

export function getAnimationTarget() {
  return target;
}

export function animate(from: Mat2, to: Mat2, duration = 800) {
  cancelAnimation(); // 이미 진행 중이면 먼저 멈춤
  const start = performance.now();
  target = to;

  const step = (now: number) => {
    const t = Math.min(Math.max((now - start) / duration, 0), 1);

    if (t >= 1) {
      setMatrix(to); // 마지막은 목표값 그대로
      frameId = null;
      target = null;
      return;
    }

    setMatrix(lerpMat(from, to, ease(t)));
    frameId = requestAnimationFrame(step);
  };

  frameId = requestAnimationFrame(step);
}

export function cancelAnimation() {
  if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }
  target = null;
}

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
