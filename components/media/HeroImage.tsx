import { ResponsiveImage } from "./ResponsiveImage";

const HERO_WIDTH = 1920;
const HERO_HEIGHT = 1080;

export function HeroImage({ className }: { className?: string }) {
  return (
    <ResponsiveImage
      basePath="/hero/hero-1280"
      widths={[640, 960, 1280, 1920]}
      alt="Professional security guard on duty in Kenya"
      width={HERO_WIDTH}
      height={HERO_HEIGHT}
      className={className}
      priority
      sizes="100vw"
    />
  );
}
