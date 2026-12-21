/**
 * Complete the function body
 *
 * To run the tests : `deno test src/arrays/arrays_test.ts`
 *
 * As you will see, TypeScript will considerably
 * improve the autocomplete experience in your editor.
 */

export function removeNumbersBelowThreshold(
  array: number[],
  threshold: number,
): number[] | [] {
  const result: number[] = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] >= threshold) result.push(array[i]);
  }
  return result;
}

export function filterStringByLength(
  array: string[],
  minLength: number,
  maxLength: number,
): string[] | [] {
  const result: string[] = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i].length >= minLength && array[i].length <= maxLength) {
      result.push(array[i]);
    }
  }
  return result;
}

export function getOnlyTheLowercaseLettersOfTheString(string: string): string {
  let result: string = "";
  for (let i = 0; i < string.length; i++) {
    if (string[i] === string[i].toLocaleLowerCase()) {
      result += string[i];
    }
  }
  return result;
}
