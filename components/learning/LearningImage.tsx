/* eslint-disable @next/next/no-img-element */

import type { MediaAsset } from "@/src/types/content"

interface LearningImageProps {
  asset: MediaAsset
  className?: string
}

export function LearningImage({ asset, className }: LearningImageProps) {
  return <img src={asset.url} alt={asset.alt ?? ""} className={className} />
}
