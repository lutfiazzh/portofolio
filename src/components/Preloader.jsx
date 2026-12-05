import { useEffect } from "react";

const MIN_DURATION = 800;

// Shown until the page has fully loaded (and at least MIN_DURATION ms), then calls onDone.
const Preloader = ({ onDone }) => {
  useEffect(() => {
    let timer;
    const start = performance.now();
    const finish = () => {
      const remaining = Math.max(0, MIN_DURATION - (performance.now() - start));
      timer = setTimeout(onDone, remaining);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, [onDone]);

  return (
    <div className="w-screen h-screen fixed inset-0 flex items-center justify-center bg-black z-50">
      <svg className="w-10 h-10 animate-spin text-violet-600" viewBox="0 0 24 24" aria-label="Loading">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeDasharray="60"
          strokeDashoffset="20"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default Preloader;
