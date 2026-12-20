export function assertPositiveSeconds(seconds: number) {
  if (!Number.isSafeInteger(seconds) || seconds <= 0) {
    throw new RangeError("The expiry window must be a positive integer in seconds.");
  }
}
