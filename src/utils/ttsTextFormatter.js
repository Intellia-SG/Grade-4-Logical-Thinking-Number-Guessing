/**
 * Converts Python operators and Grade 4 logic notation into natural spoken English
 * for narration while keeping 1:1 parity with visible UI text.
 */
export function formatCodeForSpeech(rawText = '') {
  if (!rawText) return '';
  let text = String(rawText).trim();

  text = text.replace(/random\.randint\(1,\s*10\)/g, 'random number from 1 to 10');
  text = text.replace(/int\(input\([^)]*\)\)/g, 'input number');
  text = text.replace(/secret_number/g, 'secret number');
  text = text.replace(/!=/g, ' is not equal to ');
  text = text.replace(/==/g, ' equals ');
  text = text.replace(/<=/g, ' is less than or equal to ');
  text = text.replace(/>=/g, ' is greater than or equal to ');
  text = text.replace(/</g, ' is less than ');
  text = text.replace(/>/g, ' is greater than ');
  text = text.replace(/=/g, ' gets ');

  text = text.replace(/\s+/g, ' ').replace(/\s+([,?.!])/g, '$1').trim();
  return text;
}
