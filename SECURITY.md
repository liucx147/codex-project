# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 0.1.x   | :white_check_mark: |
| < 0.1.0 | :x:                |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Report privately by emailing **[INSERT SECURITY EMAIL]** with:

- A clear description of the vulnerability and its impact.
- A reproduction (steps, code snippet, or a link to a private fork).
- The commit / version where you observed the issue.

We aim to acknowledge reports within 3 business days and ship a fix or
mitigation within 30 days, depending on severity.

## Out of Scope

skill-forge is a local-first tool that runs user-authored `workflow.json`
descriptions. The following are explicitly out of scope for the security
policy:

- Behaviour of third-party LLMs / APIs called by `llm-prompt` or `http-fetch`
  nodes (these run in the user'"'"'s own environment under their own credentials).
- Risks caused by the user editing `scripts/aggregate-feedback.mjs` or the
  weekly-digest workflow to call untrusted endpoints.
- Issues in `node_modules/` dependencies — please report upstream.

## Automation Policy

AI-driven automation (see `docs/AUTOMATION-POLICY.md`) is **never** permitted
to merge PRs, close issues, or modify release artifacts. Any deviation should
be reported as a security incident.