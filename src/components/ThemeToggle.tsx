"use client";

import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import T from "./T";
import { Button } from "./ui/Button";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Reserve the space so the menu bar does not shift on load
    return <div className="size-9" aria-hidden="true" />;
  }

  return (
    <Button
      size="icon"
      variant="ghost"
      className="size-9 rounded-full"
      onClick={() => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }}
    >
      {resolvedTheme === "dark" ? (
        <SunIcon className="size-[18px]" />
      ) : (
        <MoonIcon className="size-[18px]" />
      )}
      <span className="sr-only">
        <T en="Theme Toggle" km="ប្តូររូបរាងភ្លឺ ឬងងឹត" />
      </span>
    </Button>
  );
}
