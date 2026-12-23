# Blood tooling experiment

**Status:** isolated research spike; not part of the website runtime.

KAW v2 keeps Next.js, React, TypeScript, MDX, JSON, and Zod as the production stack. Blood is being evaluated in a separate folder so experiments cannot affect the deployed application.

## Current maturity

The official Blood site describes the language as **early pre-alpha** and explicitly warns that its cryptography and TLS are unaudited. Do not use Blood cryptography or TLS in production.

The project also publishes standalone CLI tools built with Blood:

- `bgrep` — text search (ripgrep-style)
- `bfd` — file discovery (fd-style)
- `bjq` — JSON querying (jq-style)
- `bdu` — disk usage
- `bawk` — POSIX awk

The CLI tools have separate versioned releases and SHA-256 manifests. Verify the relevant Windows release and checksum before installing.

## Experiment goals

1. Try the Blood compiler in a disposable folder using the official quick start.
2. Build a tiny standalone proof-of-concept for inspecting public portfolio JSON/MDX metadata.
3. Compare the result with the existing TypeScript/Zod content validation; do not replace it.
4. Evaluate the CLI tools separately for read-only content search and JSON inspection.
5. Keep all experiments optional and outside the Next.js runtime/build pipeline.

## Safe first tests

Run these from the repository root after installing the official CLI tools for your OS:

```sh
# Locate public content files
bfd -t f '' content

# Search content metadata and documentation
bgrep -n 'featured|published|visibility' content docs

# Inspect a JSON file without modifying it
bjq 'keys' content/profile/personal.json

# Compare JSON output with jq on the same file
bjq -c 'keys' content/profile/personal.json
jq  -c 'keys' content/profile/personal.json
```

For the language compiler, follow the quick start on the official site in a disposable directory. Do not install toolchains or change the portfolio's package dependencies as part of this experiment.

Use only repository-public content. Do not point these tools at private employer/customer files, credentials, `.env` files, or local working directories containing confidential data.

## Acceptance criteria

1. Verify tool versions and SHA-256 checksums against official release manifests.
2. Keep the compiler proof-of-concept self-contained under this directory.
3. Run read-only against portfolio-public content.
4. For JSON checks, compare output with `jq` and require byte-identical output for the selected query.
5. Record OS, tool version, command, elapsed time, and result before making any performance claim.
6. No Blood dependency is added to the website runtime, deployment, or CI until a separate architecture and security review approves it.

## Upstream references

- https://blood-lang.org/
- https://blood-lang.org/changelog
- https://blood-lang.org/bgrep
- https://blood-lang.org/bfd
- https://blood-lang.org/bjq
