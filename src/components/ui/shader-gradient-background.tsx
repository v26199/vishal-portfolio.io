"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER_SOURCE = `
  attribute vec2 position;
  varying vec2 v_uv;
  void main() {
    v_uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  varying vec2 v_uv;

  void main() {
    vec2 uv = v_uv;
    
    // Aspect ratio correction
    vec2 aspect_uv = uv;
    float aspect = u_resolution.x / u_resolution.y;
    aspect_uv.x *= aspect;
    
    // 4 Blobs moving in organic paths
    vec2 blob1 = vec2(0.15 + 0.20 * sin(u_time * 0.08), 0.25 + 0.18 * cos(u_time * 0.11));
    vec2 blob2 = vec2(0.85 + 0.15 * cos(u_time * 0.14), 0.75 + 0.20 * sin(u_time * 0.07));
    vec2 blob3 = vec2(0.50 + 0.25 * sin(u_time * 0.11), 0.45 + 0.25 * cos(u_time * 0.16));
    vec2 blob4 = vec2(0.30 + 0.18 * cos(u_time * 0.06), 0.80 + 0.15 * sin(u_time * 0.09));
    
    // Mouse interaction influence
    vec2 mouse_norm = u_mouse / u_resolution;
    blob3 += (mouse_norm - 0.5) * 0.12;
    
    // Correct aspect ratio of blob positions
    blob1.x *= aspect;
    blob2.x *= aspect;
    blob3.x *= aspect;
    blob4.x *= aspect;
    
    // Distances to blobs
    float d1 = length(aspect_uv - blob1);
    float d2 = length(aspect_uv - blob2);
    float d3 = length(aspect_uv - blob3);
    float d4 = length(aspect_uv - blob4);
    
    // Weight calculations (inverse distance squared with smooth decay)
    float w1 = 1.0 / (1.0 + d1 * d1 * 6.5);
    float w2 = 1.0 / (1.0 + d2 * d2 * 7.5);
    float w3 = 1.0 / (1.0 + d3 * d3 * 5.0);
    float w4 = 1.0 / (1.0 + d4 * d4 * 8.0);
    
    float sum_w = w1 + w2 + w3 + w4;
    w1 /= sum_w;
    w2 /= sum_w;
    w3 /= sum_w;
    w4 /= sum_w;
    
    // High-end premium dark color palette
    vec3 col_base = vec3(0.012, 0.015, 0.035); // Slate-950 base
    vec3 col_sky = vec3(0.04, 0.28, 0.65);     // Darkened sky-500
    vec3 col_teal = vec3(0.03, 0.38, 0.35);    // Darkened teal-500
    vec3 col_violet = vec3(0.24, 0.08, 0.48);  // Darkened violet-500
    vec3 col_indigo = vec3(0.12, 0.10, 0.42);  // Darkened indigo-500
    
    // Mix colors based on weights
    vec3 gradient_col = col_sky * w1 + col_teal * w2 + col_violet * w3 + col_indigo * w4;
    
    // Blend with base dark color to keep text contrast compliant
    vec3 final_color = mix(col_base, gradient_col, 0.48);
    
    // Add micro-grain noise overlay for rich textured look
    float noise = fract(sin(dot(uv + u_time * 0.005, vec2(12.9898, 78.233))) * 43758.5453);
    final_color += (noise - 0.5) * 0.032;
    
    gl_FragColor = vec4(final_color, 1.0);
  }
`;

export function ShaderGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check if user is on mobile or prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      console.log("Mobile device detected, falling back to static CSS gradient for performance.");
      setWebglSupported(false);
      return;
    }

    // Initialize WebGL context
    const gl =
      canvas.getContext("webgl") ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      console.warn("WebGL not supported, falling back to CSS gradient background.");
      setWebglSupported(false);
      return;
    }

    // Compile Shader Helper
    const compileShader = (source: string, type: number): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(VERTEX_SHADER_SOURCE, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(FRAGMENT_SHADER_SOURCE, gl.FRAGMENT_SHADER);

    if (!vertexShader || !fragmentShader) {
      setWebglSupported(false);
      return;
    }

    // Link Program
    const program = gl.createProgram();
    if (!program) {
      setWebglSupported(false);
      return;
    }
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      setWebglSupported(false);
      return;
    }

    gl.useProgram(program);

    // Vertex buffer for a full screen quad
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform Locations
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");

    // Tracks
    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    gl.viewport(0, 0, width, height);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      gl.viewport(0, 0, width, height);
    };
    window.addEventListener("resize", handleResize);

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = height - e.clientY; // Flip coordinates for WebGL screen coords
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Throttle settings: Target ~30fps for ultra-low CPU/battery usage
    const fps = 30;
    const interval = 1000 / fps;
    let lastDrawTime = performance.now();
    let startTime = performance.now();
    let isVisible = true;

    // Visibility listener to pause loop when tab is backgrounded
    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Render loop
    const render = (now: number) => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const delta = now - lastDrawTime;
      if (delta >= interval) {
        lastDrawTime = now - (delta % interval);

        // Smoothly interpolate mouse coordinates
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        // Set uniforms
        const elapsedSeconds = prefersReducedMotion ? 0 : (now - startTime) / 1000;
        gl.uniform1f(timeLoc, elapsedSeconds);
        gl.uniform2f(resolutionLoc, width, height);
        gl.uniform2f(mouseLoc, mouse.x, mouse.y);

        // Draw
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      // If prefersReducedMotion is active, draw once and don't request another frame
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // Trigger initial render
    if (prefersReducedMotion) {
      // Draw once
      gl.uniform1f(timeLoc, 0);
      gl.uniform2f(resolutionLoc, width, height);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);

      gl.deleteBuffer(buffer);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteProgram(program);
    };
  }, []);

  if (!webglSupported) {
    // Elegant CSS-based fallback if WebGL fails
    return (
      <div
        className="fixed inset-0 -z-20 pointer-events-none bg-slate-950"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 25%, rgba(14, 165, 233, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 85% 75%, rgba(20, 184, 166, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 55%),
            radial-gradient(circle at 35% 85%, rgba(139, 92, 246, 0.08) 0%, transparent 45%)
          `,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-20 block w-full h-full"
    />
  );
}
