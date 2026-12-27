
import { useEffect, useRef } from "react";

const CursorGlow = () => {
  const cursorRef = useRef(null);
  const positionRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const frameRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      targetRef.current = {
        x: e.clientX,
        y: e.clientY,
      };

      cursor.style.opacity = "1";
    };

    const handleMouseLeave = () => {
      cursor.style.opacity = "0";
    };

    const animate = () => {
      const current = positionRef.current;
      const target = targetRef.current;

      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;

      frameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden opacity-0 transition-opacity duration-300 md:block motion-reduce:hidden"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Outer golden glow */}
      <div className="absolute -left-10 -top-10 h-20 w-20 rounded-full bg-accent/10 blur-2xl" />

      {/* Inner glow */}
      <div className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-accent/20 blur-xl" />

      {/* Golden center */}
      <div className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-accent-light shadow-[0_0_8px_var(--color-accent-light),0_0_20px_var(--color-accent)]" />

      {/* Bright center point */}
      <div className="absolute -left-px -top-px h-[2px] w-[2px] rounded-full bg-white" />
    </div>
  );
};

export default CursorGlow;
