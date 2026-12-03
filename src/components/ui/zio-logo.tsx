import React from "react";
import Image from "next/image";

interface ZioLogoProps {
  variant?: "full" | "icon";
  width: number;
  height: number;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export function ZioLogo({
  variant = "full",
  width,
  height,
  alt = "ZIO TECH LIMITED",
  className = "object-contain",
  priority = false,
}: ZioLogoProps) {
  const lightSrc =
    variant === "icon" ? "/zio/ziotech-icon.svg" : "/zio/ziotech-logo.svg";
  const darkSrc =
    variant === "icon"
      ? "/zio/ziotech-icon-dark.svg"
      : "/zio/ziotech-logo-dark.svg";

  return (
    <>
      <Image
        src={lightSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`if-light ${className}`}
      />
      <Image
        src={darkSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`if-dark ${className}`}
      />
    </>
  );
}

export default ZioLogo;
