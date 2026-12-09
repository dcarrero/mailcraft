# Security Policy

## Supported versions

Only the latest release of MailCraft receives security fixes.

| Version | Supported |
|---|---|
| 0.9.x (latest) | Yes |
| Older | No |

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

Report them privately through GitHub: go to the **Security** tab of this repository and click **Report a vulnerability**. If that is not possible, write to **info@colorvivo.com** with the subject `MailCraft security`.

Include as much as you can:

- What the problem is and what an attacker could do with it
- Steps to reproduce, or a proof of concept
- Affected version or commit
- Any idea you have for a fix

We will acknowledge your report within 5 working days and keep you informed until it is fixed. Once a fix is released we are happy to credit you, unless you prefer to stay anonymous.

## Scope

In scope: the code in this repository.

Please do not run automated scanners or denial-of-service tests against any public instance, do not access other users' data, and do not send email to people who have not agreed to it. Test against your own local copy whenever possible.

## Security model in short

- Template code is **never executed on the server**. Templates are rendered by a safe interpreter (`src/lib/rendering/safe-jsx-renderer.tsx`) that only understands static JSX.
- Previews run in sandboxed iframes without scripts.
- Every server action checks the session and the ownership of the record, and validates its input (Zod schemas for documents, brand kits, names and ids).
- Rendering has hard limits: field sizes, document size, a CPU time limit per render and a maximum output size.
- Quotas and email rate limits are checked and recorded atomically (PostgreSQL advisory locks).
- Email sending (magic links and test emails) is rate limited and test emails only go to the account owner.
