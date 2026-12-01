import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Apple Touch Icon (180x180 PNG) for iOS/Safari and Android home screens.
 * Uses a full-bleed #061224 square because iOS applies its own rounded mask.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#061224",
        }}
      >
        <svg width="144" height="144" viewBox="0 0 64 64" fill="none">
          <path
            d="M32 9L10 23L13.5 27L32 15.2L50.5 27L54 23L32 9Z"
            fill="#D9531E"
          />
          <path
            d="M15 53V29H22L32 39.2L42 29H49V53H42V38.2L32 48.2L22 38.2V53H15Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    ),
    size,
  );
}

