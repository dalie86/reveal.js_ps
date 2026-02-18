// reveal-export-agent.js
// Агент для экспорта слайдов Reveal.js в PDF или PPTX
// Использует DeckTape (PDF) и Marp CLI (PPTX)

const { exec } = require('child_process');
const path = require('path');

function exportToPDF(inputHtml, outputPdf, callback) {
  const decktapeCmd = `npx decktape reveal ${inputHtml} ${outputPdf}`;
  exec(decktapeCmd, (error, stdout, stderr) => {
    if (error) {
      callback(`Ошибка экспорта PDF: ${stderr}`);
    } else {
      callback(null, `PDF успешно экспортирован: ${outputPdf}`);
    }
  });
}

function exportToPPTX(inputMd, outputPptx, callback) {
  const marpCmd = `npx @marp-team/marp-cli ${inputMd} --pptx -o ${outputPptx}`;
  exec(marpCmd, (error, stdout, stderr) => {
    if (error) {
      callback(`Ошибка экспорта PPTX: ${stderr}`);
    } else {
      callback(null, `PPTX успешно экспортирован: ${outputPptx}`);
    }
  });
}

// Пример использования:
// exportToPDF('index.html', 'presentation.pdf', console.log);
// exportToPPTX('examples/markdown.md', 'presentation.pptx', console.log);

module.exports = { exportToPDF, exportToPPTX };