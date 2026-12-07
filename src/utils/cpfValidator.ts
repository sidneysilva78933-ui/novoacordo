/**
 * Utilities for formatting and validating Brazilian CPF numbers.
 */

export function cleanCPF(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatCPF(raw: string): string {
  const digits = cleanCPF(raw).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

export function validateCPF(raw: string): { isValid: boolean; message?: string } {
  const digits = cleanCPF(raw);

  if (digits.length === 0) {
    return { isValid: false, message: 'Por favor, informe seu CPF.' };
  }

  if (digits.length !== 11) {
    return { isValid: false, message: 'O CPF deve conter exatamente 11 dígitos numéricos.' };
  }

  // Reject sequences like 000.000.000-00, 111.111.111-11, etc.
  if (/^(\d)\1{10}$/.test(digits)) {
    return { isValid: false, message: 'CPF inválido (sequência de números repetidos).' };
  }

  // Compute 1st check digit
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(digits.charAt(i), 10) * (10 - i);
  }
  let rest = 11 - (sum % 11);
  const firstCheck = rest === 10 || rest === 11 ? 0 : rest;

  if (firstCheck !== parseInt(digits.charAt(9), 10)) {
    return { isValid: false, message: 'CPF inválido. Verifique os números informados.' };
  }

  // Compute 2nd check digit
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(digits.charAt(i), 10) * (11 - i);
  }
  rest = 11 - (sum % 11);
  const secondCheck = rest === 10 || rest === 11 ? 0 : rest;

  if (secondCheck !== parseInt(digits.charAt(10), 10)) {
    return { isValid: false, message: 'CPF inválido. Verifique os números informados.' };
  }

  return { isValid: true };
}

export function validateFullName(name: string): { isValid: boolean; message?: string } {
  const trimmed = name.trim();
  if (trimmed.length < 3) {
    return { isValid: false, message: 'Por favor, digite seu nome completo.' };
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length < 2) {
    return { isValid: false, message: 'Por favor, informe ao menos nome e sobrenome.' };
  }
  if (!/^[\p{L}\s'-]+$/u.test(trimmed)) {
    return { isValid: false, message: 'O nome não deve conter números ou caracteres especiais.' };
  }
  return { isValid: true };
}
