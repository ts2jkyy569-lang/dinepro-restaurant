import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-black flex flex-col justify-center items-center z-[9999]">
      <h1 className="text-5xl font-bold text-white">
        Dine<span className="text-yellow-400">Pro</span>
      </h1>

      <div className="mt-8 w-40 h-2 bg-neutral-700 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 animate-pulse w-full"></div>
      </div>
    </div>
  );
}