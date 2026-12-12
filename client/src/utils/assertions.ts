// export function assertFile(val: unknown): asserts val is File {
//   if (val instanceof File) return;
//   throw new TypeError("Input is not an instance of 'File'");
// }

type FileAssertion = (val: unknown) => asserts val is File;
export const assertFile: FileAssertion = (val) => {
  if (val instanceof File) return;
  throw new TypeError("Input is not an instance of 'File'");
};
