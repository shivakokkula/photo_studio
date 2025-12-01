export interface ProcessedImage {
  originalUrl: string;
  processedUrl: string | null;
  loading: boolean;
  error: string | null;
  prompt: string;
}

export enum PresetPrompt {
  WHITE_BG = "Remove the background and replace it with a pure white background suitable for e-commerce.",
  STUDIO_LIGHTING = "Enhance the lighting to look like professional studio photography, crisp and bright.",
  SHADOWS = "Add a soft, natural drop shadow beneath the object to give it depth on a white background.",
  RETRO = "Apply a vintage retro film aesthetic filter.",
  VIBRANT = "Make the colors more vibrant and appealing for a product listing."
}
