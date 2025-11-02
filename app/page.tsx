"use client";
import { useEffect, useRef } from "react";

export default function Page() {
  const ref = useRef<HTMLCanvasElement>(null!); // nullを除外して初期化

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return; // 念のためnullチェック
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // eslint-disable-next-line prefer-const
    let x = 60, y = 60, vx = 3, vy = 2, r = 20;
    let raf: number;

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      x += vx;
      y += vy;
      if (x < r || x > canvas.width - r) vx *= -1;
      if (y < r || y > canvas.height - r) vy *= -1;

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main style={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>
      <h1 style={{ position: "absolute", top: 16, fontSize: 18 }}>
        Mini Canvas Game
      </h1>
      <canvas
        ref={ref}
        width={640}
        height={400}
        style={{ border: "1px solid #ccc", background: "#fff" }}
      />
    </main>
  );
}
