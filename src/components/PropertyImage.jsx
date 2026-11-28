import { useState } from "react";
import villaArtwork from "../assets/property-villa.svg";
import apartmentArtwork from "../assets/property-apartment.svg";
import skylineArtwork from "../assets/property-skyline.svg";

function getFallback(type) {
  const name = String(type || "").toLowerCase();
  if (name === "villa" || name === "house") return villaArtwork;
  if (name === "apartment") return apartmentArtwork;
  return skylineArtwork;
}

export default function PropertyImage({ src, type, fallback, alt = "", eager = false, className = "", ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const image = !src || failedSrc === src ? fallback || getFallback(type) : src;

  return (
    <img
      {...props}
      src={image}
      alt={alt}
      className={"havenly-property-image " + className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      onError={() => {
        if (src && image === src) setFailedSrc(src);
      }}
    />
  );
}
