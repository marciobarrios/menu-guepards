// A small valid school-style menu grid, generated locally without external data.
// A page is either one dish repeated across a Monday–Friday row, or a grid of
// week rows (top to bottom) whose cells hold a dish or "" for a blank day.
/** @param {string} [title] @param {(string | string[][])[]} [pages] */
export function menuPdf(title = "octubre 2026", pages = ["- Test dish"]) {
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ")}] /Count ${pages.length} >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Title (${title}) >>`,
  ];
  for (const [i, dish] of pages.entries()) {
    const rows = Array.isArray(dish) ? dish : [Array(5).fill(dish)];
    const stream = rows.flatMap((row, r) => row.map((cell, c) =>
      cell ? `BT /F1 12 Tf ${50 + c * 100} ${700 - r * 100} Td (${cell}) Tj ET` : ""
    )).filter(Boolean).join("\n") + "\n";
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${6 + i * 2} 0 R >>`,
      `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`,
    );
  }
  let pdf = "%PDF-1.7\n";
  const offsets = [0];
  objects.forEach((object, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${object}\nendobj\n`;
  });
  const startxref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 4 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;
  return Buffer.from(pdf);
}
