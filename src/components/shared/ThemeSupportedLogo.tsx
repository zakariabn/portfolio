"use client";

import { useTheme } from "next-themes";
import Image from "next/image";

export default function ThemeSupportedLogo() {
  const { theme } = useTheme();

  return (
    <>
      {theme === "light" ? (
        <Image src={"/signature.svg"} alt='Logo' width={100} height={85} />
      ) : (
        <Image
          src={"/signature-white.svg"}
          alt='Logo'
          width={100}
          height={85}
        />
      )}
    </>
  );
}
