import { MdxRenderer } from "@/lib/mdx/mdx-renderer";
import styles from "./mdx-content.module.css";

export interface MdxContentProps {
  source: string;
  className?: string;
}

export function MdxContent({
  source,
  className,
}: MdxContentProps) {
  return (
    <article
      className={[
        styles.content,
        className,
      ].filter(Boolean).join(" ")}
    >
      <MdxRenderer source={source} />
    </article>
  );
}
