"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

interface IProps {
  defaultTheme?: "dark" | "light";
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function ToggleThemeButton({ defaultTheme }: IProps) {
  const { setTheme, theme } = useTheme();

  const handleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className='hover:cursor-pointer'>
      {theme === "dark" ? (
        <SunIcon onClick={handleTheme} />
      ) : (
        <MoonIcon onClick={handleTheme} />
      )}
    </div>
  );
}
