import type {ClassLevel} from '../types/ncert';

export interface OfficialNcertBookInfo {
  bookCode: string;
  bookTitle: string;
  chapterPdfUrl: string;
  answersPdfUrl: string;
  portalUrl: string;
}

export function getOfficialNcertBookInfo(
  classLevel: ClassLevel,
  chapterNumber: number,
): OfficialNcertBookInfo {
  if (classLevel === '9') {
    const chPad = String(chapterNumber).padStart(2, '0');
    return {
      bookCode: 'iemh1',
      bookTitle: 'NCERT Class IX — Mathematics (Rationalised Edition)',
      chapterPdfUrl: `https://ncert.nic.in/textbook/pdf/iemh1${chPad}.pdf`,
      answersPdfUrl: 'https://ncert.nic.in/textbook/pdf/iemh1an.pdf',
      portalUrl: `https://ncert.nic.in/textbook.php?iemh1=${chapterNumber}-12`,
    };
  }

  if (classLevel === '10') {
    const chPad = String(chapterNumber).padStart(2, '0');
    return {
      bookCode: 'jemh1',
      bookTitle: 'NCERT Class X — Mathematics (Rationalised Edition)',
      chapterPdfUrl: `https://ncert.nic.in/textbook/pdf/jemh1${chPad}.pdf`,
      answersPdfUrl: 'https://ncert.nic.in/textbook/pdf/jemh1an.pdf',
      portalUrl: `https://ncert.nic.in/textbook.php?jemh1=${chapterNumber}-14`,
    };
  }

  if (classLevel === '11') {
    const chPad = String(chapterNumber).padStart(2, '0');
    return {
      bookCode: 'kemh1',
      bookTitle: 'NCERT Class XI — Mathematics (Rationalised Edition)',
      chapterPdfUrl: `https://ncert.nic.in/textbook/pdf/kemh1${chPad}.pdf`,
      answersPdfUrl: 'https://ncert.nic.in/textbook/pdf/kemh1an.pdf',
      portalUrl: `https://ncert.nic.in/textbook.php?kemh1=${chapterNumber}-14`,
    };
  }

  // Class 12 is split across Part I (Chapters 1–6: lemh1) and Part II (Chapters 7–13: lemh2)
  if (chapterNumber <= 6) {
    const chPad = String(chapterNumber).padStart(2, '0');
    return {
      bookCode: 'lemh1',
      bookTitle: 'NCERT Class XII — Mathematics Part I (Rationalised Edition)',
      chapterPdfUrl: `https://ncert.nic.in/textbook/pdf/lemh1${chPad}.pdf`,
      answersPdfUrl: 'https://ncert.nic.in/textbook/pdf/lemh1an.pdf',
      portalUrl: `https://ncert.nic.in/textbook.php?lemh1=${chapterNumber}-6`,
    };
  }

  const part2Ch = chapterNumber - 6;
  const chPad = String(part2Ch).padStart(2, '0');
  return {
    bookCode: 'lemh2',
    bookTitle: 'NCERT Class XII — Mathematics Part II (Rationalised Edition)',
    chapterPdfUrl: `https://ncert.nic.in/textbook/pdf/lemh2${chPad}.pdf`,
    answersPdfUrl: 'https://ncert.nic.in/textbook/pdf/lemh2an.pdf',
    portalUrl: `https://ncert.nic.in/textbook.php?lemh2=${part2Ch}-7`,
  };
}
