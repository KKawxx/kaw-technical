# Blood tooling experiment

**Status:** isolated research spike; not part of the website runtime.

KAW v2 keeps Next.js, React, TypeScript, MDX, JSON, and Zod as the production stack. Blood is being explored as an optional local content-inspection tool only. Nothing in this folder is required to build or deploy the portfolio.

## Why this experiment

The Blood project currently publishes CLI tools built with Blood, including:

- `bfd` — parallel file discovery (an alternative to `fd`)
- `bgrep` — text search (an alternative to `rg`)
- `bjq` — JSON querying (an alternative to `jq`)

The language compiler/reference is a separate maturity question. Do not assume that the compiler is ready or introduce Blood source into the Next.js application until its official release and toolchain are verified.

## Safe first tests

Run these from the repository root after installing the official Blood CLI tools for your OS:

```sh
# Locate public content files
bfd -t f 'content'

# Search content metadata and documentation
bgrep -n 'featured\|published\|visibility' content docs

# Inspect a JSON file without modifying it
bjq 'keys' content/profile/personal.json

# Compare JSON output with jq on the same file
bjq -c 'keys' content/profile/personal.json
jq  -c 'keys' content/profile/personal.json
```

Use only repository-public content. Do not point these tools at private employer/customer files, credentials, `.env` files, or local working directories containing confidential data.

## Acceptance criteria

1. The tool versions and SHA-256 checksums are verified against the official Blood release page.
2. The commands run read-only against this repository.
3. For JSON checks, compare output with `jq` and require byte-identical output for the selected query.
4. Record OS, tool version, command, elapsed time, and result before making any performance claim.
5. If the compiler becomes available, create a separate tiny proof-of-concept and evaluate it independently. Do not replace Next.js or add a runtime dependency.

## Upstream references

- https://blood-lang.org/
- https://blood-lang.org/changelog
- https://blood-lang.org/bgrep
- https://blood-lang.org/bfd
- https://blood-lang.org/bjq
