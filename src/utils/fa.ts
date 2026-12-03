export function fa(value: number | string): string {
  return String(value).replace(/[0-9]/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
}

export function faNumber(value: number): string {
  return new Intl.NumberFormat('fa-IR').format(value);
}
