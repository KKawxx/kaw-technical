import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

import { mdxComponents } from "@/lib/mdx/mdx-components";
import {
  MdxSecurityError,
} from "@/lib/mdx/mdx-errors";
import {
  validateMdxSource,
} from "@/lib/mdx/mdx-security";

export interface MdxRendererOptions {
  source: string;
}

export function validateMdx(source: string): void {
  const result = validateMdxSource(source);

  if (!result.success) {
    throw new MdxSecurityError(result.errors);
  }
}

export function MdxRenderer({
  source,
}: MdxRendererOptions) {
  validateMdx(source);

  return (
    <MDXRemote
      source={source}
      components={mdxComponents}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      }}
    />
  );
}
