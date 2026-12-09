"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { images } from "@/lib/images";

// next/image with a fallback photo, so a missing placeholder never shows a broken image.
export default function SafeImage(props: ImageProps) {
  const [src, setSrc] = useState(props.src);
  return <Image {...props} src={src} alt={props.alt} onError={() => setSrc(images.hero)} />;
}
