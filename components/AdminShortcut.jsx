"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Secret shortcut: type "edit" anywhere outside inputs to jump to /admin
// (middleware sends you to login if you're not signed in).
const AdminShortcut = () => {
  const router = useRouter();

  useEffect(() => {
    let buf = "";
    let timer = 0;
    const onKey = (e) => {
      const t = e.target;
      if (
        t instanceof HTMLInputElement ||
        t instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.key.length !== 1
      )
        return;
      buf = (buf + e.key.toLowerCase()).slice(-8);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (buf = ""), 1500);
      if (buf.endsWith("edit")) {
        buf = "";
        router.push("/admin");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [router]);

  return null;
};

export default AdminShortcut;
