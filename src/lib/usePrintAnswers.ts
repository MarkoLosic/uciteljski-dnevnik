import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

// Štampa se ili list ili rješenja, nikad zajedno: list ide djetetu.
export function usePrintAnswers() {
  const [printingAnswers, setPrintingAnswers] = useState(false);
  useEffect(() => {
    const reset = () => setPrintingAnswers(false);
    window.addEventListener('afterprint', reset);
    return () => window.removeEventListener('afterprint', reset);
  }, []);
  const printAnswers = () => {
    flushSync(() => setPrintingAnswers(true));
    window.print();
  };
  return { printingAnswers, printAnswers };
}
