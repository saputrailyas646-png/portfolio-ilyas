import joe from "../joe.jpg";
import { useState, useEffect } from "react";

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 30);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const slide = setTimeout(() => setExit(true), 400);
      const done = setTimeout(onFinish, 1200);
      return () => {
        clearTimeout(slide);
        clearTimeout(done);
      };
    }
  }, [progress, onFinish]);

  return (
    <div className={`loader ${exit ? "loader-exit" : ""}`}>
      <img src={joe} alt="Loading" className="loader-img" />
      <div className="loader-bar">
        <div className="loader-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="loader-text">{progress}%</p>
    </div>
  );
}
