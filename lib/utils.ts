export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function formatRupee(value: number) {
  return `₹${value.toFixed(0)}`;
}
