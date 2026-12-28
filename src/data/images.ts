// Prototype photos extracted to public/images/ (SVG wrappers, same photos).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const IMAGES = {
  dubaiSkyline: `${basePath}/images/dubaiSkyline.svg`,
  abuDhabiCorniche: `${basePath}/images/abuDhabiCorniche.svg`,
  toyotaCamry: `${basePath}/images/toyotaCamry.svg`,
  landCruiser: `${basePath}/images/landCruiser.svg`,
  mercedesVClass: `${basePath}/images/mercedesVClass.svg`,
  toyotaHiace: `${basePath}/images/toyotaHiace.svg`,
} as const;
