import React from "react";

type LogoProps = {
  size?: number;
  withText?: boolean;
};

const Logo: React.FC<LogoProps> = ({ size = 44, withText = true }) => {
  return (
    <div className="flex items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {/* Buildings */}
        <path d="M32 8C23 8 18 15 18 24V47C18 51 23 54 32 54C41 54 46 51 46 47V24C46 15 41 8 32 8Z" fill="#1C1A1F" />
        <path d="M49 21C42.5 21 39 26 39 33V48C39 51.5 42.5 54 49 54C55.5 54 59 51.5 59 48V33C59 26 55.5 21 49 21Z" fill="#1C1A1F" />
        <path d="M13 30C8.2 30 5.5 34.3 5.5 39V49C5.5 51.8 8.2 54 13 54C17.8 54 20.5 51.8 20.5 49V39C20.5 34.3 17.8 30 13 30Z" fill="#1C1A1F" />

        {/* Window cuts */}
        <g stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.96">
          <path d="M23 14Q32 9.8 41 14" />
          <path d="M23.5 20Q32 16.2 40.5 20" />
          <path d="M24 26Q32 22.8 40 26" />
          <path d="M24 32Q32 29.2 40 32" />
          <path d="M24.5 38Q32 35.9 39.5 38" />
          <path d="M25.2 44Q32 42.6 38.8 44" />

          <path d="M43.2 25Q49 21.8 54.8 25" />
          <path d="M43.8 30Q49 27.8 54.2 30" />
          <path d="M44.2 35Q49 33.4 53.8 35" />
          <path d="M44.6 40Q49 39 53.4 40" />
          <path d="M45 45Q49 44.3 53 45" />

          <path d="M8.4 34Q13 31.6 17.6 34" />
          <path d="M8.8 38Q13 36.3 17.2 38" />
          <path d="M9.1 42Q13 40.8 16.9 42" />
          <path d="M9.4 46Q13 45.4 16.6 46" />
        </g>

        {/* Curved base */}
        <path d="M3 49C17 57.5 47 57.5 61 49L61.5 50.8C47.2 59.3 16.8 59.3 2.5 50.8L3 49Z" fill="#1C1A1F" />
      </svg>

      {withText && (
        <div className="hidden sm:flex flex-col leading-none">
          <span className="text-lg font-bold text-primary">أبعاد</span>
          <span className="text-[10px] tracking-wider text-muted-foreground">ABAD REAL ESTATE</span>
        </div>
      )}
    </div>
  );
};

export default Logo;
