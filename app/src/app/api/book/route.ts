import PDFDocument from "pdfkit";
import { NextResponse } from "next/server";
import {
  alphabet,
  dailyRoutine,
  essentialPhrases,
  grammarRoadmap,
  pronunciationGuides,
  resources,
  threeMonthSchedule,
  vocabulary,
} from "@/app/data/bookContent";

const addSectionTitle = (doc: PDFKit.PDFDocument, title: string) => {
  doc.moveDown(1.2);
  doc.font("Helvetica-Bold").fontSize(18).fillColor("#0f172a").text(title);
  doc.moveDown(0.3);
  doc
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.width - doc.page.margins.right, doc.y)
    .strokeColor("#1d4ed8")
    .lineWidth(1)
    .stroke();
  doc.moveDown(0.5);
  doc.font("Helvetica").fontSize(11).fillColor("black");
};

const addParagraph = (doc: PDFKit.PDFDocument, text: string) => {
  doc.font("Helvetica").fontSize(11).fillColor("#0f172a").text(text, {
    align: "left",
    lineGap: 4,
  });
  doc.moveDown(0.5);
};

export const GET = async () => {
  const doc = new PDFDocument({
    size: "A4",
    margin: 56,
    bufferPages: true,
    info: {
      Title: "English for Construction & Warehouse – 3 Month Plan",
      Author: "Agentic Learning Coach",
      Subject: "B2 English Roadmap for Construction & Warehouse Work",
    },
  });

  const chunks: Uint8Array[] = [];
  const pdfBufferPromise = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });

  doc.font("Helvetica-Bold").fontSize(22).fillColor("#1d4ed8");
  doc.text("Английский для работы в Англии", { align: "left" });
  doc.moveDown(0.5);
  doc.fontSize(16).fillColor("#0f172a");
  doc.text("Путь к уровню B2 за 3 месяца (строительство и склад)");
  doc.moveDown(0.8);
  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("#1f2937")
    .text(
      "Комплексная программа изучения английского языка, ориентированная на работу в строительной фирме или на складе. Следуйте недельному плану, чтобы развить навыки от алфавита до уверенной коммуникации на уровне B2.",
      { lineGap: 4 }
    );

  addSectionTitle(doc, "Структура 12 недель");
  threeMonthSchedule.forEach((week) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(13)
      .fillColor("#1d4ed8")
      .text(`Неделя ${week.week}: ${week.theme}`);
    doc.moveDown(0.3);
    doc.font("Helvetica").fontSize(11).fillColor("#0f172a");
    doc.text("Фокус:");
    doc.list(week.focusAreas, {
      bulletRadius: 2,
      textIndent: 16,
      lineGap: 2,
    });
    doc.moveDown(0.3);
    doc.text("Ежедневные задачи:");
    doc.list(week.tasks, {
      bulletRadius: 2,
      textIndent: 16,
      lineGap: 2,
    });
    doc.moveDown(0.8);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, alphabet.title);
  addParagraph(
    doc,
    "Освойте алфавит и базовые звуки, обращайте внимание на типичные рабочие слова и сочетания. Повторяйте вслух и записывайте собственные примеры."
  );
  alphabet.letters.forEach((entry) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(entry.letter, { continued: true })
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#1f2937")
      .text(` — звук ${entry.sound}; примеры: ${entry.cue}`);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, "Произношение: ключевые ориентиры");
  pronunciationGuides.forEach((guide) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(guide.topic);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#1f2937")
      .text(guide.description, { lineGap: 3 });
    doc.font("Helvetica-Oblique").fontSize(10).fillColor("#334155");
    doc.text(`Примеры: ${guide.examples.join(", ")}`);
    doc.moveDown(0.6);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, "Грамматика от A1 до B2");
  grammarRoadmap.forEach((stage) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(13)
      .fillColor("#1d4ed8")
      .text(stage.title);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#0f172a")
      .text(stage.goal, { lineGap: 3 });
    doc.font("Helvetica-Oblique").fontSize(10).fillColor("#334155");
    stage.examples.forEach((example) => {
      doc.text(`${example.en} — ${example.ru}`, { lineGap: 2 });
    });
    doc.moveDown(0.6);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, "20 ключевых слов для стройки и склада");
  vocabulary.forEach((item) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(`${item.word} ${item.transcription}`);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#1f2937")
      .text(`${item.translation}. Пример: ${item.context}`, { lineGap: 3 });
    doc.moveDown(0.4);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, "10 рабочих фраз");
  essentialPhrases.forEach((phrase) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(phrase.phrase);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#1f2937")
      .text(phrase.translation);
    doc.font("Helvetica-Oblique").fontSize(10).fillColor("#334155");
    doc.text(`Когда использовать: ${phrase.whenToUse}`, { lineGap: 3 });
    doc.moveDown(0.6);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, "Ежедневный ритм обучения");
  dailyRoutine.forEach((block) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(block.title);
    doc.font("Helvetica").fontSize(11).fillColor("#1f2937");
    doc.list(block.items, {
      bulletRadius: 2,
      textIndent: 16,
      lineGap: 2,
    });
    doc.moveDown(0.6);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  addSectionTitle(doc, "Рекомендуемые ресурсы");
  resources.forEach((resource) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#1d4ed8")
      .text(resource.title);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#0f172a")
      .text(resource.url);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#1f2937")
      .text(resource.description, { lineGap: 3 });
    doc.moveDown(0.6);
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
    }
  });

  doc.end();

  const pdfBuffer = await pdfBufferPromise;
  const arrayBuffer = pdfBuffer.buffer.slice(
    pdfBuffer.byteOffset,
    pdfBuffer.byteOffset + pdfBuffer.byteLength
  ) as ArrayBuffer;

  return new NextResponse(arrayBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="english-construction-b2-plan.pdf"',
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
