export function setupCanvas(
  canvas: HTMLCanvasElement,
  onResize: (ctx: CanvasRenderingContext2D) => void,
) {
  const ctx = canvas.getContext("2d");
  if (ctx == null) {
    throw new Error("Canvas를 불러올 수 없습니다.");
  }

  const resize = () => {
    const dpr = window.devicePixelRatio;
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    onResize(ctx);
  };

  window.addEventListener("resize", resize);
  resize();
  return ctx;
}
