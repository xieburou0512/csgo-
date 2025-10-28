import { useEffect, useState } from "react";

export const useUserHeight = () => {
  const [userHeight, setUserHeight] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setUserHeight(window.innerHeight);
    };

    handleResize(); // Set initial height

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return {
    userHeight,
  };
};