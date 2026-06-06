/** Client-side PDF — captures the live preview DOM (colors, layout, fonts). */
export async function downloadLandingPagePdf(
  root: HTMLElement,
  filename: string,
  onProgress?: (message: string) => void,
): Promise<void> {
  onProgress?.("Preparing preview…");
  await document.fonts.ready;

  const images = Array.from(root.querySelectorAll("img"));
  await Promise.all(
    images.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }),
    ),
  );

  // Allow fonts, images, and layout to settle
  await new Promise((r) => setTimeout(r, 500));

  onProgress?.("Generating PDF…");

  const html2pdf = (await import("html2pdf.js")).default;

  const width = root.scrollWidth;
  const height = root.scrollHeight;

  // Keep canvas within browser limits while staying sharp
  let scale = 2;
  while (height * scale > 12000 && scale > 1) scale -= 0.25;

  const safeName = filename.trim().replace(/\.pdf$/i, "") || "Landing Page";

  await html2pdf()
    .set({
      margin: 0,
      filename: `${safeName}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale,
        useCORS: true,
        allowTaint: true,
        logging: false,
        width,
        height,
        windowWidth: width,
        scrollX: 0,
        scrollY: -window.scrollY,
        backgroundColor: "#ffffff",
      },
      jsPDF: {
        unit: "px",
        format: [width * scale, height * scale],
        orientation: "portrait",
      },
    })
    .from(root)
    .save();

  onProgress?.("Done");
}
