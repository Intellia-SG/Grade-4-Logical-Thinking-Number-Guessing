export function validateNumericInput(rawValue, expectedValue) {
  const trimmed = String(rawValue ?? '').trim();
  if (trimmed === '') {
    return { valid: false, isEmpty: true, parsed: null };
  }
  const parsed = Number(trimmed);
  if (Number.isNaN(parsed)) {
    return { valid: false, isEmpty: false, parsed: null };
  }
  return {
    valid: parsed === Number(expectedValue),
    isEmpty: false,
    parsed,
  };
}

export function validatePracticeAnswer(question, submission) {
  if (!question) return false;
  if (question.format === 'numeric_input') {
    return validateNumericInput(submission, question.correctValue).valid;
  }
  return Number(submission) === Number(question.correctIndex);
}
