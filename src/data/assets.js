const BASE = import.meta.env.BASE_URL;

export const ASSET_BASE_URL = `${BASE}assets`;

export const ASSETS = {
  resumePdf: `${ASSET_BASE_URL}/Vinu_V_Resume.pdf`,
  heroEmblem: `${ASSET_BASE_URL}/hero-emblem.webp`,
  favicon: `${BASE}favicon.png`,
  projects: {
    agriculture: `${ASSET_BASE_URL}/projects/smart-ai-agriculture.webp`,
    anpr: `${ASSET_BASE_URL}/projects/number-plate-detection.webp`,
    library: `${ASSET_BASE_URL}/projects/library-management.webp`,
  },
};
