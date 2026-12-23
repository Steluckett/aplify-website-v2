"use client";

import { useEffect } from "react";

import { noteArrival } from "@/lib/arrival";

/**
 * Notes where the visitor came from, once, when the site first loads in a
 * tab (`lib/arrival`). Draws nothing. It only ever leaves the browser with
 * a Book a demo form.
 */
export const Arrival = () => {
  useEffect(() => {
    noteArrival();
  }, []);
  return null;
};
