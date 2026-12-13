import { animate, getAnimationTarget } from "./animation";
import { identity } from "./math";
import { getMatrix } from "./state";

const applyBtn = document.querySelector<HTMLButtonElement>("#apply-btn");
const resetBtn = document.querySelector<HTMLButtonElement>("#reset-btn");

export function initControls() {
  if (applyBtn == null || resetBtn == null) {
    throw new Error("적용/리셋 버튼을 찾을 수 없습니다.");
  }

  // 애니메이션 도중에 다시 누르면 getMatrix()는 중간 행렬이므로, 원래 목표를 우선 사용
  applyBtn.addEventListener("click", () => {
    animate(identity(), getAnimationTarget() ?? getMatrix());
  });
  resetBtn.addEventListener("click", () => {
    animate(getMatrix(), identity());
  });
}
