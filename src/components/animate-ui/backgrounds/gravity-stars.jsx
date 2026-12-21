import { useCallback, useEffect, useRef } from "react";

function createStars(count, width, height, starsSize, starsOpacity, movementSpeed) {
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = movementSpeed * (0.4 + Math.random() * 0.8);
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.max(0.75, Math.random() * starsSize + 0.5),
      opacity: Math.min(1, starsOpacity * (0.45 + Math.random() * 0.55)),
      baseOpacity: Math.min(1, starsOpacity * (0.45 + Math.random() * 0.55)),
      mass: Math.random() * 0.8 + 0.6,
      glowMultiplier: 1,
      glowVelocity: 0,
    };
  });
}

export function GravityStarsBackground({
  starsCount = 75,
  starsSize = 2,
  starsOpacity = 0.75,
  starsColor,
  glowIntensity = 15,
  glowAnimation = "ease",
  movementSpeed = 0.3,
  mouseInfluence = 100,
  mouseGravity = "attract",
  gravityStrength = 75,
  starsInteraction = false,
  starsInteractionType = "bounce",
  className = "",
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const sizeRef = useRef({ width: 0, height: 0 });
  const colorRef = useRef(starsColor || "#E0E0E0");

  const resolveColor = useCallback(() => {
    if (starsColor && starsColor !== "currentColor") {
      colorRef.current = starsColor;
      return;
    }
    if (containerRef.current && typeof window !== "undefined") {
      colorRef.current = window.getComputedStyle(containerRef.current).color || "#E0E0E0";
    }
  }, [starsColor]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);

      sizeRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (starsRef.current.length === 0) {
        starsRef.current = createStars(
          starsCount,
          width,
          height,
          starsSize,
          starsOpacity,
          movementSpeed
        );
      } else {
        for (const star of starsRef.current) {
          if (star.x > width) star.x = Math.random() * width;
          if (star.y > height) star.y = Math.random() * height;
        }
      }
    };

    resolveColor();
    starsRef.current = [];
    updateCanvasSize();

    const resizeObserver = new ResizeObserver(updateCanvasSize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(resolveColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      pointerRef.current = { x, y, active: inside };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let frameId = 0;

    const draw = () => {
      const { width, height } = sizeRef.current;
      const stars = starsRef.current;
      const pointer = pointerRef.current;
      const activeColor = colorRef.current;

      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        for (let i = 0; i < stars.length; i += 1) {
          const star = stars[i];
          let targetGlow = 1;

          if (pointer.active) {
            const dx = pointer.x - star.x;
            const dy = pointer.y - star.y;
            const distSq = dx * dx + dy * dy;
            const maxDist = Math.max(1, mouseInfluence);

            if (distSq < maxDist * maxDist && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const proximity = 1 - dist / maxDist;
              const force = (proximity * gravityStrength * 0.0025) / star.mass;
              const direction = mouseGravity === "repel" ? -1 : 1;

              star.vx += (dx / dist) * force * direction;
              star.vy += (dy / dist) * force * direction;
              targetGlow = 1 + proximity * 1.8;
            }
          }

          if (glowAnimation === "instant") {
            star.glowMultiplier = targetGlow;
          } else if (glowAnimation === "spring") {
            const stiffness = 0.14;
            const damping = 0.78;
            star.glowVelocity =
              (star.glowVelocity + (targetGlow - star.glowMultiplier) * stiffness) * damping;
            star.glowMultiplier += star.glowVelocity;
          } else {
            star.glowMultiplier += (targetGlow - star.glowMultiplier) * 0.1;
          }

          const maxVelocity = Math.max(1.8, movementSpeed * 6);
          const speed = Math.hypot(star.vx, star.vy);
          if (speed > maxVelocity) {
            star.vx = (star.vx / speed) * maxVelocity;
            star.vy = (star.vy / speed) * maxVelocity;
          }

          // Gentle velocity relaxation back toward base drift
          const dampingFactor = pointer.active ? 0.992 : 0.985;
          if (speed > movementSpeed * 1.2) {
            star.vx *= dampingFactor;
            star.vy *= dampingFactor;
          }

          star.x += star.vx;
          star.y += star.vy;

          if (star.x < -10) star.x = width + 10;
          if (star.x > width + 10) star.x = -10;
          if (star.y < -10) star.y = height + 10;
          if (star.y > height + 10) star.y = -10;
        }

        if (starsInteraction) {
          for (let i = 0; i < stars.length; i += 1) {
            const a = stars[i];
            for (let j = i + 1; j < stars.length; j += 1) {
              const b = stars[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const minDist = (a.size + b.size) * 2.2;
              const distSq = dx * dx + dy * dy;

              if (distSq > 0.01 && distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq);
                const nx = dx / dist;
                const ny = dy / dist;

                if (starsInteractionType === "merge") {
                  a.vx = (a.vx + b.vx) * 0.5;
                  a.vy = (a.vy + b.vy) * 0.5;
                } else {
                  const impulse = 0.08;
                  a.vx -= nx * impulse;
                  a.vy -= ny * impulse;
                  b.vx += nx * impulse;
                  b.vy += ny * impulse;
                }
              }
            }
          }
        }
      }

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        ctx.save();
        ctx.globalAlpha = Math.min(1, star.baseOpacity * (0.85 + (star.glowMultiplier - 1) * 0.25));
        ctx.fillStyle = activeColor;
        ctx.shadowColor = activeColor;
        ctx.shadowBlur = glowIntensity * star.glowMultiplier;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [
    glowAnimation,
    glowIntensity,
    gravityStrength,
    mouseGravity,
    mouseInfluence,
    movementSpeed,
    resolveColor,
    starsCount,
    starsInteraction,
    starsInteractionType,
    starsOpacity,
    starsSize,
  ]);

  const hasPositionClass = /\b(static|fixed|absolute|relative|sticky)\b/.test(className);
  const positionClass = hasPositionClass ? "" : "relative";

  return (
    <div
      ref={containerRef}
      data-slot="gravity-stars-background"
      className={`pointer-events-none ${positionClass} size-full overflow-hidden ${className}`.trim()}
      {...props}
    >
      <canvas ref={canvasRef} className="block size-full" aria-hidden="true" />
    </div>
  );
}
