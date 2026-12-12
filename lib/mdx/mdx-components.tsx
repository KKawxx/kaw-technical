import NextImage from "next/image";
import React, {
  type ComponentProps,
  type ReactNode,
} from "react";

import hljs from "highlight.js";

function getText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getText).join("");
  }

  if (React.isValidElement<{ children?: ReactNode }>(node)) {
    return getText(node.props.children);
  }

  return "";
}

function CodeBlock({
  children,
}: {
  children?: ReactNode;
}) {
  const codeElement = React.Children.toArray(children).find(
    (child) => React.isValidElement(child),
  );

  const codeProps =
    React.isValidElement<{
      className?: string;
      children?: ReactNode;
    }>(codeElement)
      ? codeElement.props
      : undefined;

  const code = getText(codeProps?.children ?? children);
  const languageClass = codeProps?.className ?? "";
  const language = languageClass.replace(/^language-/, "");

  const plainLanguages = [
    "text",
    "plaintext",
    "cisco",
    "ios",
    "fortios",
    "fortigate",
    "console",
  ];

  let highlighted = "";

  try {
    if (plainLanguages.includes(language)) {
      highlighted = hljs.highlight(code, {
        language: "plaintext",
      }).value;
    } else if (language && hljs.getLanguage(language)) {
      highlighted = hljs.highlight(code, {
        language,
      }).value;
    } else {
      highlighted = hljs.highlightAuto(code).value;
    }
  } catch {
    highlighted = hljs.highlight(code, {
      language: "plaintext",
    }).value;
  }

  return (
    <pre className="kaw-mdx-code">
      <code
        className={
          language ? `hljs language-${language}` : "hljs"
        }
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
    </pre>
  );
}

function InlineCode({
  children,
}: ComponentProps<"code">) {
  return <code className="kaw-mdx-inline-code">{children}</code>;
}

function Heading1(props: ComponentProps<"h1">) {
  return <h1 className="kaw-mdx-h1" {...props} />;
}

function Heading2(props: ComponentProps<"h2">) {
  return <h2 className="kaw-mdx-h2" {...props} />;
}

function Heading3(props: ComponentProps<"h3">) {
  return <h3 className="kaw-mdx-h3" {...props} />;
}

function Paragraph(props: ComponentProps<"p">) {
  return <p className="kaw-mdx-paragraph" {...props} />;
}

function UnorderedList(props: ComponentProps<"ul">) {
  return <ul className="kaw-mdx-list" {...props} />;
}

function OrderedList(props: ComponentProps<"ol">) {
  return <ol className="kaw-mdx-list kaw-mdx-ordered-list" {...props} />;
}

function ListItem(props: ComponentProps<"li">) {
  return <li className="kaw-mdx-list-item" {...props} />;
}

function Blockquote(props: ComponentProps<"blockquote">) {
  return <blockquote className="kaw-mdx-blockquote" {...props} />;
}

function HorizontalRule() {
  return <hr className="kaw-mdx-divider" />;
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="kaw-mdx-table-wrapper">
      <table className="kaw-mdx-table" {...props} />
    </div>
  );
}

function Link({
  href,
  children,
  ...props
}: ComponentProps<"a">) {
  const isSafe =
    typeof href === "string" &&
    (
      href.startsWith("/") ||
      href.startsWith("#") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:")
    );

  if (!isSafe) {
    return <span>{children}</span>;
  }

  const external = href.startsWith("https://");

  return (
    <a
      href={href}
      className="kaw-mdx-link"
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      {...props}
    >
      {children}
    </a>
  );
}

function Image({
  src,
  alt,
  ...props
}: ComponentProps<typeof NextImage>) {
  const safe =
    typeof src === "string" &&
    (
      src.startsWith("/") ||
      src.startsWith("https://")
    );

  if (!safe) return null;

  return (
    <figure className="kaw-mdx-image">
      <NextImage
        src={src}
        alt={alt}
        loading="lazy"
        width={1200}
        height={800}
        sizes="100vw"
        unoptimized
        {...props}
      />
      {alt ? (
        <figcaption>{alt}</figcaption>
      ) : null}
    </figure>
  );
}

function Strong(props: ComponentProps<"strong">) {
  return <strong {...props} />;
}

function Emphasis(props: ComponentProps<"em">) {
  return <em {...props} />;
}

function Delete(props: ComponentProps<"del">) {
  return <del {...props} />;
}

function TaskListItem({
  children,
  ...props
}: ComponentProps<"li">) {
  return (
    <li className="kaw-mdx-task-item" {...props}>
      {children}
    </li>
  );
}

export const mdxComponents = {
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  p: Paragraph,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  blockquote: Blockquote,
  hr: HorizontalRule,
  table: Table,
  a: Link,
  img: Image,
  pre: CodeBlock,
  code: InlineCode,
  strong: Strong,
  em: Emphasis,
  del: Delete,
  input: TaskListItem,
};
