import { useState, useEffect } from "react";

export function useWorldClocks() {
  const [mounted, setMounted] = useState(false);
  const [myTime, setMyTime] = useState("");
  const [yourTime, setYourTime] = useState("");

  useEffect(() => {
    setMounted(true);

    const updateClocks = () => {
      const now = new Date();

      // My time (Vietnam Asia/Ho_Chi_Minh GMT+7)
      const formattedMy = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setMyTime(formattedMy);

      // Your time (Browser local)
      const formattedYour = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setYourTime(formattedYour);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  return { mounted, myTime, yourTime };
}
