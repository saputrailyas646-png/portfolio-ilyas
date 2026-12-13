import { useEffect, useRef, useState } from "react";

export default function CursorDot() {
  const dotRef = useRef(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => {
      dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const over = (e) => {
      setHover(!!e.target.closest("a, button"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div className="cursor-dot" ref={dotRef}>
      <div className={`cursor-circle ${hover ? "cursor-hover" : ""}`}>
        <span>Klik</span>
      </div>
    </div>
  );
}
