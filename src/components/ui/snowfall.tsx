"use client";

import { isChristmasSeason } from "@/lib/season";
import ReactSnowfall from "react-snowfall";

const Snowfall = () => {
  if (!isChristmasSeason()) return null;
  return (
    <ReactSnowfall
      color="white"
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
      }}
    />
  );
};

export default Snowfall;
