// Dipakai bersama oleh render.js (build), cv.js (browser) dan scripts/assets.mjs.

/** Alamat PDF CV per versi, mis. /files/cv/Evan-Suryadinata-CV-Tech.pdf */
export const cvFile = (profile, version) => `/files/cv/${profile.name.replace(/\s+/g, '-')}-CV-${profile.cvVersions[version].label}.pdf`;
