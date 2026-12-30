/**
 * Joins truthy class names into a single string with zero external dependencies.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
