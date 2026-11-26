// Architecture Placeholder for Future AI Image Generation
// Designed for seamless future integration with Gemini / Imagen APIs

export const AI_SERVICE_CONFIG = {
  isAvailable: false,
  version: '1.0.0-placeholder',
  futureProvider: 'Google Gemini / Imagen API',
  note: 'AI generation is planned for a future update. The current version fully supports text wishes and optional photo uploads.'
}

/**
 * Interface contract for future AI generation integration.
 * In this version, it safely reports the status without fake simulations.
 */
export async function generateSurpriseArt({ prompt, style = 'watercolor' }) {
  return {
    success: false,
    message: 'AI Image Generation is scheduled for a future version. You can customize colors, add personal photos, or create text-only surprises right now!',
    imageUrl: null
  }
}
