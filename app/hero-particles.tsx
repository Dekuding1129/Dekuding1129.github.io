"use client";

import { useEffect, useRef } from "react";

const PAPER = "236, 231, 220";
const AMBER = "200, 121, 63";

const FOCAL = 820;
const CAMERA_Z = 300;
const FIELD_DEPTH = 900;

const LINK_DISTANCE = 118;
const LINK_DISTANCE_MOBILE = 80;

const PARTICLE_FLOOR = 80;
const PARTICLE_CAP = 360;
const PARTICLE_AREA_DIVISOR = 6000;

const PARTICLE_FLOOR_MOBILE = 90;
const PARTICLE_CAP_MOBILE = 140;
const PARTICLE_AREA_DIVISOR_MOBILE = 8000;

type Particle = {
  x: number;
  y: number;
  z: number;
  ax: number;
  ay: number;
  sx: number;
  sy: number;
  phase: number;
  r: number;
  alpha: number;
  warm: boolean;
};

type Projected = {
  sx: number;
  sy: number;
  depth: number;
  scale: number;
  r: number;
  alpha: number;
  warm: boolean;
  phase: number;
};

function createGlowSprite(core: string, mid: string): HTMLCanvasElement {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;

  const g = sprite.getContext("2d");
  if (!g) return sprite;

  const gradient = g.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, `rgba(${core}, 1)`);
  gradient.addColorStop(0.18, `rgba(${core}, 0.55)`);
  gradient.addColorStop(0.45, `rgba(${mid}, 0.16)`);
  gradient.addColorStop(1, `rgba(${mid}, 0)`);

  g.fillStyle = gradient;
  g.fillRect(0, 0, size, size);
  return sprite;
}

function createParticle(width: number, height: number): Particle {
  return {
    x: (Math.random() * 2 - 1) * width * 0.55,
    y: (Math.random() * 2 - 1) * height * 0.55,
    z: Math.random() * FIELD_DEPTH,
    ax: 4 + Math.random() * 26,
    ay: 4 + Math.random() * 26,
    sx: 0.0002 + Math.random() * 0.0009,
    sy: 0.0002 + Math.random() * 0.0009,
    phase: Math.random() * Math.PI * 2,
    r: 0.8 + Math.random() * 2,
    alpha: 0.2 + Math.random() * 0.45,
    warm: Math.random() < 0.18,
  };
}

export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia(
      "(max-width: 900px), (pointer: coarse)",
    );
    let reduced = motionQuery.matches;
    let mobile = mobileQuery.matches;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let staticRaf = 0;
    let last = 0;
    let elapsed = 0;
    let inView = true;
    let presence = 0;
    const view = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0, active: false };
    const soft = { x: 0, y: 0 };

    const creamSprite = createGlowSprite("255, 250, 240", PAPER);
    const warmSprite = createGlowSprite("255, 214, 170", AMBER);

    const particleBudget = () => {
      const area = width * height;

      if (mobile) {
        return Math.max(
          PARTICLE_FLOOR_MOBILE,
          Math.min(
            PARTICLE_CAP_MOBILE,
            Math.round(area / PARTICLE_AREA_DIVISOR_MOBILE),
          ),
        );
      }

      return Math.max(
        PARTICLE_FLOOR,
        Math.min(PARTICLE_CAP, Math.round(area / PARTICLE_AREA_DIVISOR)),
      );
    };

    const seed = () => {
      particles = Array.from({ length: particleBudget() }, () =>
        createParticle(width, height),
      );
    };

    const paint = (dt: number, still = false) => {
      const step = still ? 0 : Math.min(dt, 48) / 16.667;

      if (still) {
        presence = mouse.active ? 1 : 0;
      } else {
        presence += ((mouse.active ? 1 : 0) - presence) * 0.07 * step;
      }

      if (!still) {
        elapsed += Math.min(dt, 48);
        view.x += (target.x - view.x) * 0.06 * step;
        view.y += (target.y - view.y) * 0.06 * step;
      }

      if (mouse.active) {
        if (still) {
          soft.x = mouse.x;
          soft.y = mouse.y;
        } else {
          soft.x += (mouse.x - soft.x) * 0.16 * step;
          soft.y += (mouse.y - soft.y) * 0.16 * step;
        }
      }

      // Desktop: pointer parallax. Mobile: slow continuous spin.
      const yaw = mobile
        ? elapsed * 0.00035
        : view.x * 0.65 + Math.sin(elapsed * 0.00012) * 0.05;
      const pitch = mobile
        ? Math.sin(elapsed * 0.00035) * 0.08
        : view.y * 0.4;

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const cx = width / 2 + view.x * 30;
      const cy = height / 2 + view.y * 20;

      const projected: Projected[] = [];

      for (const p of particles) {
        const fx =
          p.x + (still ? 0 : Math.sin(elapsed * p.sx + p.phase) * p.ax);
        const fy =
          p.y + (still ? 0 : Math.cos(elapsed * p.sy + p.phase) * p.ay);

        // Rotate around the field centre, then project through the camera.
        const dz = p.z - FIELD_DEPTH / 2;
        const x1 = fx * cosY - dz * sinY;
        const z1 = fx * sinY + dz * cosY;
        const y1 = fy * cosP - z1 * sinP;
        const z2 = fy * sinP + z1 * cosP;

        const depth = Math.max(60, z2 + FIELD_DEPTH / 2 + CAMERA_Z);
        const scale = FOCAL / depth;

        // Depth-layered parallax: near particles travel further than far ones.
        let sx = cx + x1 * scale + view.x * (scale - 0.55) * 55;
        let sy = cy + y1 * scale + view.y * (scale - 0.55) * 35;

        // Twisting lens around the pointer: an obvious, local reaction.
        if (presence > 0.01) {
          const ldx = sx - soft.x;
          const ldy = sy - soft.y;
          const ldistSq = ldx * ldx + ldy * ldy;
          const lensRadius = 260;

          if (ldistSq < lensRadius * lensRadius && ldistSq > 0.01) {
            const ldist = Math.sqrt(ldistSq);
            const t = 1 - ldist / lensRadius;
            const angle = t * t * 0.6 * presence;
            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);
            const nx = ldx * cosA - ldy * sinA;
            const ny = ldx * sinA + ldy * cosA;
            const pull = 1 - t * 0.14 * presence;

            sx = soft.x + nx * pull;
            sy = soft.y + ny * pull;
          }
        }

        projected.push({
          sx,
          sy,
          depth,
          scale,
          r: p.r,
          alpha: p.alpha,
          warm: p.warm,
          phase: p.phase,
        });
      }

      // Draw far particles first so near ones sit on top.
      projected.sort((a, b) => b.depth - a.depth);

      ctx.clearRect(0, 0, width, height);

      // Soft amber wash where the mouse is.
      if (presence > 0.01) {
        const glow = ctx.createRadialGradient(
          soft.x,
          soft.y,
          0,
          soft.x,
          soft.y,
          260,
        );
        glow.addColorStop(0, `rgba(200, 121, 63, ${0.06 * presence})`);
        glow.addColorStop(1, "rgba(200, 121, 63, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(soft.x - 260, soft.y - 260, 520, 520);

        // Small marker so the interaction point is visible.
        const ring = 22 + Math.sin(performance.now() / 480) * 2;
        ctx.beginPath();
        ctx.arc(soft.x, soft.y, ring, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 121, 63, ${0.35 * presence})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(soft.x, soft.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 121, 63, ${0.85 * presence})`;
        ctx.fill();
      }

      // Constellation web, brighter for nearer pairs and warmer near the cursor.
      // Mobile uses a shorter link radius and skips the warm buckets entirely:
      // there is no cursor presence there, so the warm tint would never show.
      const linkDistance = mobile ? LINK_DISTANCE_MOBILE : LINK_DISTANCE;
      const linkDistanceSq = linkDistance * linkDistance;
      const levels = 6;
      const maxLineAlpha = mobile ? 0.18 : 0.24;
      const cool = Array.from({ length: levels }, () => new Path2D());
      const warm = mobile
        ? null
        : Array.from({ length: levels }, () => new Path2D());

      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.sx < -60 || a.sx > width + 60 || a.sy < -60 || a.sy > height + 60) {
          continue;
        }

        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistanceSq) {
            const proximity = 1 - Math.sqrt(distSq) / linkDistance;
            const depthBoost = Math.min(1.35, (a.scale + b.scale) * 0.5);
            let alpha = proximity * 0.2 * (0.45 + depthBoost * 0.5);

            let nearCursor = false;
            if (presence > 0.02) {
              const mx = (a.sx + b.sx) / 2 - soft.x;
              const my = (a.sy + b.sy) / 2 - soft.y;

              if (mx * mx + my * my < 260 * 260) {
                nearCursor = true;
                alpha *= 1.3;
              }
            }

            const bucket = Math.min(
              levels - 1,
              Math.max(0, Math.floor((alpha / maxLineAlpha) * levels)),
            );
            const path = nearCursor && warm ? warm[bucket] : cool[bucket];

            path.moveTo(a.sx, a.sy);
            path.lineTo(b.sx, b.sy);
          }
        }
      }

      for (let k = 0; k < levels; k += 1) {
        const alpha = ((k + 1) / levels) * maxLineAlpha;
        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(${PAPER}, ${alpha})`;
        ctx.lineWidth = 1.15 + (k / levels) * 0.9;
        ctx.stroke(cool[k]);

        if (warm) {
          ctx.strokeStyle = `rgba(${AMBER}, ${alpha * 0.8 * presence})`;
          ctx.lineWidth = 1.25 + (k / levels) * 1;
          ctx.stroke(warm[k]);
        }
      }

      // Amber threads from the cursor into its local constellation.
      if (presence > 0.02) {
        ctx.lineWidth = 1.2;
        for (const p of projected) {
          const dx = p.sx - soft.x;
          const dy = p.sy - soft.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 250 * 250 && distSq > 0.01) {
            const alpha = (1 - Math.sqrt(distSq) / 250) * 0.3 * presence;
            ctx.strokeStyle = `rgba(${AMBER}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(soft.x, soft.y);
            ctx.lineTo(p.sx, p.sy);
            ctx.stroke();
          }
        }
      }

      // Soft glowing sprites, warmer near the pointer.
      ctx.globalCompositeOperation = "lighter";
      for (const p of projected) {
        if (p.sx < -30 || p.sx > width + 30 || p.sy < -30 || p.sy > height + 30) {
          continue;
        }

        let warm = p.warm;
        let alpha = Math.min(0.9, p.alpha * (0.4 + p.scale * 0.5));

        if (presence > 0.02) {
          const dx = p.sx - soft.x;
          const dy = p.sy - soft.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 190 * 190) {
            const boost = (1 - Math.sqrt(distSq) / 190) * presence;

            if (boost > 0.02) {
              warm = true;
              alpha = Math.min(0.95, alpha + boost * 0.5);
            }
          }
        }

        const radius = Math.min(3.4, Math.max(0.4, p.r * p.scale * 0.8));
        const size = Math.max(3, radius * 6);
        const twinkle = 0.86 + 0.14 * Math.sin(elapsed * 0.0012 + p.phase * 3);

        ctx.globalAlpha = Math.min(1, alpha * twinkle);
        ctx.drawImage(
          warm ? warmSprite : creamSprite,
          p.sx - size / 2,
          p.sy - size / 2,
          size,
          size,
        );
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, rect.width);
      const nextHeight = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(nextWidth * dpr);
      canvas.height = Math.round(nextHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!particles.length) {
        width = nextWidth;
        height = nextHeight;
        seed();
      } else {
        const scaleX = width ? nextWidth / width : 1;
        const scaleY = height ? nextHeight / height : 1;
        width = nextWidth;
        height = nextHeight;

        for (const p of particles) {
          p.x *= scaleX;
          p.y *= scaleY;
        }

        const budget = particleBudget();
        while (particles.length < budget) {
          particles.push(createParticle(width, height));
        }
        if (particles.length > budget) particles.length = budget;
      }

      if (reduced) paint(0, true);
    };

    const frame = (time: number) => {
      const dt = last ? time - last : 16.667;
      last = time;
      paint(dt);
      raf = requestAnimationFrame(frame);
    };

    // With reduced motion, still allow direct, user-driven parallax on hover.
    const repaintStatic = () => {
      if (!reduced || staticRaf) return;
      staticRaf = requestAnimationFrame(() => {
        staticRaf = 0;
        paint(0, true);
      });
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const start = () => {
      if (reduced || raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      if (inView && !document.hidden && !reduced) {
        start();
      } else {
        stop();
        if (reduced) paint(0, true);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (mobile) return;

      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        mouse.active = false;
        if (reduced) {
          repaintStatic();
        }
        return;
      }

      if (!mouse.active) {
        soft.x = x;
        soft.y = y;
      }

      mouse.x = x;
      mouse.y = y;
      mouse.active = true;
      target.x = Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2));
      target.y = Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2));

      if (reduced) {
        view.x = target.x;
        view.y = target.y;
        soft.x = x;
        soft.y = y;
        repaintStatic();
      }
    };

    const onPointerLeave = () => {
      if (mobile) return;
      mouse.active = false;
      if (reduced) {
        repaintStatic();
      }
    };

    const onMobileChange = () => {
      mobile = mobileQuery.matches;

      if (mobile) {
        mouse.active = false;
        presence = 0;
      }

      sync();
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      sync();
    };

    const onVisibilityChange = () => sync();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );

    const resizeObserver = new ResizeObserver(() => resize());

    resize();
    observer.observe(canvas);
    resizeObserver.observe(canvas);

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    mobileQuery.addEventListener("change", onMobileChange);

    sync();

    return () => {
      stop();
      if (staticRaf) cancelAnimationFrame(staticRaf);
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
      mobileQuery.removeEventListener("change", onMobileChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}
