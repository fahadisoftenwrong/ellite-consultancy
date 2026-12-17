import React from "react";

interface BrandLogoProps {
  variant?: "default" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "default",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const primaryFill = variant === "light" ? "#FAFBFA" : "#102C3A";
  const accentFill = "#C7A76C";
  const subtitleColor = variant === "light" ? "#E9F0EF" : "#4A5A63";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="46"
        height="42"
        viewBox="0 0 64 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Stylized medical cross echoing the ELLITE card emblem */}
        <path
          d="M19 6C19 4.34315 20.3431 3 22 3H34C35.6569 3 37 4.34315 37 6V16H47C48.6569 16 50 17.3431 50 19V31C50 32.6569 48.6569 34 47 34H37V44C37 45.6569 35.6569 47 34 47H22C20.3431 47 19 45.6569 19 44V34H9C7.34315 34 6 32.6569 6 31V19C6 17.3431 7.34315 16 9 16H19V6Z"
          fill={primaryFill}
        />
        {/* Dynamic upward-reaching figure inside the cross */}
        <circle cx="30" cy="19.5" r="3.4" fill={variant === "light" ? "#102C3A" : "#FAFBFA"} />
        <path
          d="M18.5 22.5C22.2 26.8 26.4 28.4 30.2 28.4C33.4 28.4 36.8 26.4 40.5 21.8C37.5 28.2 34.4 31.8 33.4 35.2C32.7 37.6 32.8 41.2 33.2 44.8H26.4C26.9 40.4 27.1 36.8 26.2 33.8C25.2 30.4 22.2 26.8 18.5 22.5Z"
          fill={variant === "light" ? "#102C3A" : "#FAFBFA"}
        />
        {/* Sweeping dynamic arc from the emblem */}
        <path
          d="M36 4.5C50.5 6.8 59.5 18.4 56.8 31.5C53.6 46.8 34.6 54.5 11.5 53.5C31.5 50.8 47.4 43.2 50.5 29.8C53.1 18.4 46.6 8.4 36 4.5Z"
          fill={accentFill}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="font-heading text-[1.35rem] font-extrabold tracking-[0.06em]"
          style={{ color: primaryFill }}
        >
          ELL<span style={{ color: accentFill }}>i</span>TE
        </span>
        <span
          className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] mt-0.5"
          style={{ color: subtitleColor }}
        >
          Consultancy
        </span>
        {showTagline && (
          <span
            className="text-[0.65rem] italic mt-1 tracking-wide"
            style={{ color: subtitleColor }}
          >
            Enhancing Quality. Ensuring Compliance. Driving Excellence.
          </span>
        )}
      </span>
    </span>
  );
}
