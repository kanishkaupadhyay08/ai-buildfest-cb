import React from "react";

export interface CivicIconProps {
  className?: string;
}

/** Eligibility: Official clipboard with verified green check */
export const EligibilityIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="5.5"
      y="5"
      width="17"
      height="19.5"
      rx="2.5"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M10.5 5C10.5 3.9 11.4 3 12.5 3H15.5C16.6 3 17.5 3.9 17.5 5V6.5H10.5V5Z"
      fill="#FFFFFF"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <circle cx="14" cy="14.5" r="4.5" fill="#DCFCE7" />
    <path
      d="M11.75 14.5L13.35 16.1L16.5 12.9"
      stroke="#15803D"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 21H18.5"
      stroke="#0B2545"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

/** Benefits: Supportive welfare emblem with subtle saffron accent */
export const BenefitsIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="14"
      cy="10"
      r="5.5"
      fill="#FEF3C7"
      stroke="#E06D1B"
      strokeWidth="1.75"
    />
    <path
      d="M14 7.5V12.5M11.5 10H16.5"
      stroke="#E06D1B"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M4.5 19.5C4.5 18.4 5.4 17.5 6.5 17.5H12.2C13.1 17.5 13.9 17.9 14.4 18.6L15 19.4H20.8C22.1 19.4 23.2 20.4 23.2 21.7C23.2 22.8 22.4 23.7 21.3 23.9L13.4 24.8C12.3 24.9 11.2 24.7 10.2 24.1L6.5 22.2H4.5V19.5Z"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  </svg>
);

/** Required Documents: Layered official records with saffron header accent */
export const DocumentsIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="8.5"
      y="3.5"
      width="14"
      height="18"
      rx="2"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.6"
    />
    <rect
      x="5.5"
      y="6.5"
      width="14"
      height="18"
      rx="2"
      fill="#FFFFFF"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M8.5 10.5H16.5"
      stroke="#E06D1B"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M8.5 14.5H16.5M8.5 18.2H14"
      stroke="#0B2545"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

/** Application Process: Stepped checklist with muted green checkmarks */
export const ProcessIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="4.5"
      width="19"
      height="19"
      rx="2.5"
      fill="#F2F6FB"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M8.2 10.2L9.5 11.5L11.8 9.2"
      stroke="#15803D"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 10.4H19.8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M8.2 15.2L9.5 16.5L11.8 14.2"
      stroke="#15803D"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 15.4H19.8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <circle cx="9.8" cy="19.8" r="1.15" fill="#E06D1B" />
    <path
      d="M14 19.8H18.2"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

/** Where to Apply / Civic Institution: Clean public office building */
export const CivicBuildingIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4.5 10.5L14 4.5L23.5 10.5H4.5Z"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M7 10.5V21M11.6 10.5V21M16.4 10.5V21M21 10.5V21"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M4 22.5H24"
      stroke="#E06D1B"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/** Official Source / Public Trust: Shield with verified green check */
export const OfficialTrustIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 3.5L22 6.8V13.4C22 18.6 18.55 22.85 14 24.5C9.45 22.85 6 18.6 6 13.4V6.8L14 3.5Z"
      fill="#DCFCE7"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M10.6 14L12.9 16.3L17.6 11.6"
      stroke="#15803D"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Plain Language Guide: Open book with saffron bookmark */
export const PlainBookIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 7.5C7.2 6.5 10.8 6.8 14 8.5C17.2 6.8 20.8 6.5 24 7.5V21C20.8 20 17.2 20.3 14 22C10.8 20.3 7.2 20 4 21V7.5Z"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M14 8.5V22"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M17.5 6.8V13.5L19.3 12.2L21.1 13.5V6.8"
      fill="#E06D1B"
      stroke="#E06D1B"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

/** Voice Input: Clean microphone with saffron acoustic accent */
export const VoiceMicIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="10.5"
      y="4"
      width="7"
      height="11.5"
      rx="3.5"
      fill="#FEF3C7"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M7 12.5C7 16.37 10.13 19.5 14 19.5C17.87 19.5 21 16.37 21 12.5"
      stroke="#E06D1B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M14 19.5V23.5M10.5 23.5H17.5"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

/** Regional Language Accessibility: Overlapping dialogue scripts */
export const MultilingualIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="11"
      y="4.5"
      width="12.5"
      height="11"
      rx="2"
      fill="#FEF3C7"
      stroke="#E06D1B"
      strokeWidth="1.65"
    />
    <rect
      x="4.5"
      y="10.5"
      width="13.5"
      height="11.5"
      rx="2"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M8.5 18.2L11.2 13.5L13.9 18.2M9.4 16.8H13"
      stroke="#0B2545"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.2 9.5H19.8"
      stroke="#E06D1B"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

/** Mobile-First Accessibility: Clean smartphone layout */
export const MobileAccessIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="8"
      y="3.5"
      width="12"
      height="21"
      rx="2.5"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M12.5 6.5H15.5"
      stroke="#0B2545"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <rect x="10.5" y="10" width="7" height="4.5" rx="1" fill="#FFFFFF" stroke="#0B2545" strokeWidth="1.2" />
    <path
      d="M11 18H17"
      stroke="#15803D"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="14" cy="21.5" r="0.9" fill="#0B2545" />
  </svg>
);

/** Category: Agriculture & Farmers */
export const AgricultureIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 22V10"
      stroke="#0B2545"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M14 13C14 9.5 16.8 6.8 20.5 6.8C20.5 10.5 17.7 13 14 13Z"
      fill="#DCFCE7"
      stroke="#15803D"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M14 16C14 12.5 11.2 9.8 7.5 9.8C7.5 13.5 10.3 16 14 16Z"
      fill="#DCFCE7"
      stroke="#15803D"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M6 22.5H22"
      stroke="#0B2545"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/** Category: Education & Scholarships */
export const EducationIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3.5 11L14 6L24.5 11L14 16L3.5 11Z"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M8 13.5V19C8 20.8 10.7 22.2 14 22.2C17.3 22.2 20 20.8 20 19V13.5"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M23 12V18.5"
      stroke="#E06D1B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/** Category: Women & Child Welfare */
export const WomenChildIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="10.5"
      cy="8"
      r="2.8"
      fill="#FEF3C7"
      stroke="#0B2545"
      strokeWidth="1.7"
    />
    <circle
      cx="18.5"
      cy="10.5"
      r="2.1"
      fill="#FEF3C7"
      stroke="#E06D1B"
      strokeWidth="1.65"
    />
    <path
      d="M5.5 22C5.5 17.8 7.7 15 10.5 15C13.3 15 15.5 17.8 15.5 22"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M15.2 22C15.5 18.8 16.9 17 18.7 17C20.6 17 22 18.8 22.2 22"
      stroke="#E06D1B"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

/** Category: Housing & Basic Utilities */
export const HousingIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4.5 13L14 5L23.5 13"
      stroke="#0B2545"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 11.5V22.5H21V11.5"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <rect
      x="12"
      y="15.5"
      width="4"
      height="7"
      fill="#FEF3C7"
      stroke="#E06D1B"
      strokeWidth="1.5"
    />
  </svg>
);

/** Category: Social Security & Pension */
export const PensionWalletIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="7"
      width="19"
      height="14.5"
      rx="2.5"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M4.5 11H23.5"
      stroke="#0B2545"
      strokeWidth="1.65"
    />
    <circle
      cx="18.2"
      cy="16.2"
      r="2.4"
      fill="#DCFCE7"
      stroke="#15803D"
      strokeWidth="1.5"
    />
    <path
      d="M8 16.2H12.5"
      stroke="#0B2545"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

/** Category: Livelihood & Small Business */
export const LivelihoodIcon: React.FC<CivicIconProps> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="9"
      width="19"
      height="13.5"
      rx="2.2"
      fill="#E6EEF8"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M10.5 9V6.8C10.5 5.8 11.3 5 12.3 5H15.7C16.7 5 17.5 5.8 17.5 6.8V9"
      stroke="#0B2545"
      strokeWidth="1.75"
    />
    <path
      d="M4.5 14.5H23.5"
      stroke="#0B2545"
      strokeWidth="1.5"
    />
    <rect x="12" y="13.2" width="4" height="2.6" rx="0.8" fill="#E06D1B" />
  </svg>
);
