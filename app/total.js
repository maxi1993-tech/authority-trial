// Sum of the amounts, starting from 0 so that an empty list gives 0.
export function total(amounts) {
  let sum = 0;
  for (const amount of amounts) sum += amount;
  return sum;
}
