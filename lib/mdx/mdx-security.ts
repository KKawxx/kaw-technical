/**
 * MDX Security
 *
 * Content is trusted only after passing this static policy.
 * Expressions, JSX, imports and exports are not allowed.
 */

export interface MdxSecurityResult {
  success: boolean;
  errors: string[];
}

const forbiddenPatterns = [
  {
    pattern: /^\s*(?:import|export)\s/m,
    message: "Import and export statements are not allowed.",
  },
  {
    pattern: /<\/?[A-Za-z][A-Za-z0-9.-]*(?:\s|\/?>)/,
    message: "JSX and raw HTML elements are not allowed.",
  },
  {
    pattern: /javascript\s*:/i,
    message: "JavaScript URLs are not allowed.",
  },
  {
    pattern: /<script\b/i,
    message: "Script elements are not allowed.",
  },
];

function removeFencedCode(source: string): string {
  const lines = source.split(/\r?\n/);
  const output: string[] = [];

  let fenceCharacter: string | null = null;
  let fenceLength = 0;

  for (const line of lines) {
    const match = line.match(/^\s{0,3}(`{3,}|~{3,})/);

    if (match) {
      const marker = match[1];
      const character = marker[0];

      if (fenceCharacter === null) {
        fenceCharacter = character;
        fenceLength = marker.length;
      } else if (
        character === fenceCharacter &&
        marker.length >= fenceLength
      ) {
        fenceCharacter = null;
        fenceLength = 0;
      }

      output.push("");
      continue;
    }

    output.push(fenceCharacter === null ? line : "");
  }

  return output.join("\n");
}

export function validateMdxSource(
  source: string,
): MdxSecurityResult {
  if (typeof source !== "string") {
    return {
      success: false,
      errors: ["MDX source must be a string."],
    };
  }

  const errors: string[] = [];
  const safeArea = removeFencedCode(source);

  for (const item of forbiddenPatterns) {
    if (item.pattern.test(safeArea)) {
      errors.push(item.message);
    }
  }

  // MDX expressions use braces. This policy intentionally disallows
  // braces in prose as well, keeping the accepted syntax predictable.
  if (/[{}]/.test(safeArea)) {
    errors.push("MDX expressions are not allowed.");
  }

  return {
    success: errors.length === 0,
    errors,
  };
}
