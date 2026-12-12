export class MdxRenderingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MdxRenderingError";
  }
}

export class MdxSecurityError extends MdxRenderingError {
  constructor(public readonly violations: string[]) {
    super(`MDX security validation failed: ${violations.join("; ")}`);
    this.name = "MdxSecurityError";
  }
}
