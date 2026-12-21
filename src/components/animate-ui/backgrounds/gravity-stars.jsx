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

function createGlowSprite(color, glowIntensity) {
  const blur = Math.max(0, glowIntensity);
  const padding = Math.ceil(blur * 1.4) + 2;
  const radius = 8;
  const size = (radius + padding) * 2;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (!sctx) return null;

  const center = size / 2;
  const grad = sctx.createRadialGradient(center, center, 0, center, center, center);
  grad.addColorStop(0, color);
  grad.addColorStop(0.28, color);
  grad.addColorStop(1, "transparent");

  sctx.fillStyle = grad;
  sctx.beginPath();
  sctx.arc(center, center, center, 0, Math.PI * 2);
  sctx.fill();

  return { canvas: sprite, scaleRatio: center / radius };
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
  const rectRef = useRef({ left: 0, top: 0, width: 0, height: 0 });
  const colorRef = useRef(starsColor || "#E0E0E0");
  const spriteRef = useRef(null);

  const rebuildSprite = useCallback(() => {
    if (typeof document === "undefined") return;
    spriteRef.current = createGlowSprite(colorRef.current, glowIntensity);
  }, [glowIntensity]);

  const resolveColor = useCallback(() => {
    if (starsColor && starsColor !== "currentColor") {
      colorRef.current = starsColor;
      rebuildSprite();
      return;
    }
    if (containerRef.current && typeof window !== "undefined") {
      colorRef.current = window.getComputedStyle(containerRef.current).color || "#E0E0E0";
      rebuildSprite();
    }
  }, [starsColor, rebuildSprite]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let isVisible = true;
    let isDocumentVisible = typeof document === "undefined" || !document.hidden;
    let frameId = 0;

    const refreshRect = () => {
      const rect = container.getBoundingClientRect();
      rectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    };

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      rectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
      if (!isVisible) return;
      const rect = rectRef.current;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      pointerRef.current = { x, y, active: inside };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    let scrollRectScheduled = false;
    const handleScroll = () => {
      if (!isVisible || scrollRectScheduled) return;
      scrollRectScheduled = true;
      window.requestAnimationFrame(() => {
        scrollRectScheduled = false;
        refreshRect();
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const draw = () => {
      frameId = 0;
      if (!isVisible || !isDocumentVisible) return;

      const { width, height } = sizeRef.current;
      const stars = starsRef.current;
      const pointer = pointerRef.current;
      const activeColor = colorRef.current;
      const sprite = spriteRef.current;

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

      if (sprite && glowIntensity > 0) {
        const ratio = sprite.scaleRatio;
        for (let i = 0; i < stars.length; i += 1) {
          const star = stars[i];
          const alpha = Math.min(1, star.baseOpacity * (0.85 + (star.glowMultiplier - 1) * 0.25));
          const drawRadius = star.size * ratio * (0.75 + star.glowMultiplier * 0.25);
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            sprite.canvas,
            star.x - drawRadius,
            star.y - drawRadius,
            drawRadius * 2,
            drawRadius * 2
          );
        }
      } else {
        ctx.fillStyle = activeColor;
        for (let i = 0; i < stars.length; i += 1) {
          const star = stars[i];
          ctx.globalAlpha = Math.min(1, star.baseOpacity * (0.85 + (star.glowMultiplier - 1) * 0.25));
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion && isVisible && isDocumentVisible) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const startLoop = () => {
      if (!frameId && isVisible && isDocumentVisible) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          refreshRect();
          startLoop();
        } else {
          pointerRef.current.active = false;
          stopLoop();
        }
      },
      { rootMargin: "120px 0px" }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible && isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    draw();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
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
