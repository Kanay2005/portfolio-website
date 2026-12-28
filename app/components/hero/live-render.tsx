"use client";

import { useEffect, useRef, useState } from "react";

import { withBasePath } from "@/app/lib/base-path";

import { fragmentSource, vertexSource } from "./shader";

// 8-bit blending stops improving the image at around this many samples.
const MAX_SAMPLES = 48;
const EYE = [4.4, 1.5, 7.2];
const TARGET = [-3.4, 0.9, 0.0];

/**
 * A live path-traced scene behind the name. It adds one sample per pixel each
 * frame, so it starts grainy and settles into a clean render, then stops.
 * Moving the pointer nudges the camera and starts the render again. Falls back
 * to a still render where WebGL isn't available.
 */
export default function LiveRender() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [samples, setSamples] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, alpha: false });
    if (!gl) {
      setFailed(true);
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vertexSource);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      setFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uSeed = gl.getUniformLocation(program, "uSeed");
    const uEye = gl.getUniformLocation(program, "uEye");
    const uTarget = gl.getUniformLocation(program, "uTarget");
    gl.uniform3fv(uTarget, TARGET);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onLost = (e: Event) => {
      e.preventDefault();
      setFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);
    let lastTick = 0;
    let slowFrames = 0;
    let scale = 0.5;
    let frame = 0;
    let raf = 0;
    let visible = true;
    let offset = [0, 0];
    let goal = [0, 0];
    let lastShown = 0;

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
        frame = 0;
      }
    };

    const tick = () => {
      raf = 0;
      if (!visible) return;
      // Ease the camera towards where the pointer asks it to be.
      const moving = Math.abs(goal[0] - offset[0]) + Math.abs(goal[1] - offset[1]) > 0.002;
      if (moving) {
        offset = [offset[0] + (goal[0] - offset[0]) * 0.12, offset[1] + (goal[1] - offset[1]) * 0.12];
        frame = 0;
      }
      if (frame >= MAX_SAMPLES) return;

      gl.uniform3f(uEye, EYE[0] + offset[0] * 1.6, EYE[1] + offset[1] * 0.6, EYE[2]);
      gl.blendColor(0, 0, 0, 1 / (frame + 1));
      gl.uniform1f(uSeed, frame * 1.37 + Math.random());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame += 1;

      // Drop the resolution once on slow devices so it stays responsive.
      const now = performance.now();
      if (lastTick && now - lastTick > 34) slowFrames += 1;
      lastTick = now;
      if (slowFrames >= 3 && scale > 0.3) {
        scale = 0.3;
        slowFrames = 0;
        resize();
      }
      // With reduced motion, keep showing the still image until it's clean.
      if (!still || frame >= MAX_SAMPLES) setShown(true);
      if (now - lastShown > 120 || frame === MAX_SAMPLES) {
        lastShown = now;
        setSamples(frame);
      }
      raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      if (still || e.pointerType !== "mouse") return;
      goal = [(e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * -2];
      kick();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    const onResize = () => {
      resize();
      kick();
    };

    resize();
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("resize", onResize);
    kick();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* The still render shows first, and stays if the live one can't run. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBasePath("/hero-render.webp")} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {!failed && (
        <>
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}
          />
          {shown && (
            <p className="absolute right-6 bottom-6 hidden font-mono text-xs text-white/60 sm:block">
              Path traced live in your browser · {samples} samples
            </p>
          )}
        </>
      )}
    </div>
  );
}
