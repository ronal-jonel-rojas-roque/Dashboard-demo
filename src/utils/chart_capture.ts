import domtoimage from "dom-to-image-more";

export async function captureChart(elementId: string) {
  const node = document.getElementById(elementId);

  if (!node) return null;

  const dataUrl = await domtoimage.toPng(node);

  return dataUrl;
}