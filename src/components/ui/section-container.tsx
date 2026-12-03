import React from "react";

export function GridSpark({
  className = "w-6 h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M12 0 C12 7 7 12 0 12 C7 12 12 17 12 24 C12 17 17 12 24 12 C17 12 12 7 12 0 Z" />
    </svg>
  );
}

export interface SectionContainerProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  crossMarkers?: boolean;
  showTopBorder?: boolean;
  showBottomBorder?: boolean;
  showVerticalBorders?: boolean;
  extendTopBorder?: boolean;
  noPadding?: boolean;
  backgroundContent?: React.ReactNode;
}

export function SectionContainer({
  children,
  id,
  className = "",
  containerClassName = "",
  crossMarkers = true,
  showTopBorder = true,
  showBottomBorder = true,
  showVerticalBorders = true,
  extendTopBorder = false,
  noPadding = false,
  backgroundContent,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`relative w-full ${
        containerClassName.includes("overflow-") ? "" : "overflow-visible"
      } ${containerClassName}`}
    >
      {backgroundContent}

      {showTopBorder && (
        <div className="w-full h-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14] absolute top-0 inset-x-0 pointer-events-none z-10" />
      )}

      <div className="relative w-full max-w-7xl mx-auto">
        {showVerticalBorders && (
          <div
            className={`absolute left-0 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14] pointer-events-none z-10 ${
              extendTopBorder
                ? "-top-36 sm:-top-44 md:-top-52 bottom-0"
                : "top-0 bottom-0"
            }`}
          />
        )}

        {showVerticalBorders && (
          <div
            className={`absolute right-0 w-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14] pointer-events-none z-10 ${
              extendTopBorder ? "-top-36 bottom-0" : "top-0 bottom-0"
            }`}
          />
        )}

        {crossMarkers && showTopBorder && (
          <>
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-30">
              <GridSpark className="w-5 h-5 sm:w-6 sm:h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45 hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors" />
            </div>
            <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-30">
              <GridSpark className="w-5 h-5 sm:w-6 sm:h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45 hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors" />
            </div>
          </>
        )}

        <div
          className={`relative ${
            noPadding ? "" : "px-5 sm:px-6 md:px-8 py-20 md:py-28 lg:py-32"
          } ${className}`}
        >
          {children}
        </div>

        {crossMarkers && showBottomBorder && (
          <>
            <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 z-30">
              <GridSpark className="w-5 h-5 sm:w-6 sm:h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45 hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors" />
            </div>
            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-30">
              <GridSpark className="w-5 h-5 sm:w-6 sm:h-6 text-[#103A5E]/30 dark:text-[#5EC2F0]/45 hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors" />
            </div>
          </>
        )}
      </div>

      {showBottomBorder && (
        <div className="w-full h-px bg-[#103A5E]/[0.11] dark:bg-[#5EC2F0]/[0.14] absolute bottom-0 inset-x-0 pointer-events-none z-10" />
      )}
    </section>
  );
}

export default SectionContainer;
