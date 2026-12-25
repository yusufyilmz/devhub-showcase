/** Draft sites and `PageForgePersistenceError` */
export class PageForgePersistenceError extends Error {
  constructor(public readonly code: string) {
    super("PageForge draft operation failed");
  }
}
