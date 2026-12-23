import { PDFDocument } from 'pdf-lib';
import fs from 'fs';

const generateInvoice = async (event) => {

  const templateBytes = fs.readFileSync('../invoice/template.pdf');
  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPages()[0];
  const { width, height } = page.getSize();
  page.drawText(event.name, { x: 100, y: height - 150, size: 12 });
  page.drawText(event.invoice, { x: 100, y: height - 170, size: 12 });
  page.drawText(event.date, { x: 100, y: height - 190, size: 12 });
  page.drawText(event.title, { x: 100, y: height - 190, size: 12 });
  page.drawText(event.eventType, { x: 100, y: height - 190, size: 12 });
  page.drawText(event.venue, { x: 100, y: height - 190, size: 12 });
  page.drawText(event.amount, { x: 100, y: height - 190, size: 12 });
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(`Invoice_${event.invoice}.pdf`, pdfBytes);
}

module.exports = generateInvoice

