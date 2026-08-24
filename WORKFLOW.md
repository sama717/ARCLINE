# WORKFLOW.md — FE-04: Vague vs. Precise Prompting

## Setup
Feature: Arcline login form. Round one built with Gemini CLI using a
single-sentence prompt in a fresh session on an empty repo
(`feature/login-v1-vague`). Round two built with Gemini CLI (separate
fresh session, same starting point) using a detailed prompt with file
references, validation rules, states, accessibility requirements, and
a verification step (`feature/login-v2-precise`).

## Correctness
Round one's backend validation was `if (email && password)` — a
truthiness check, not real validation. Any non-empty string passed:
whitespace-only email, a single-character password, `"asdf"` as an
email. It returned a fake JWT (`'mock-jwt-token'`) on every "success."
There was no real authentication logic at all. Round two's endpoint
validates email format with a regex and explicitly trims/rejects
whitespace-only input on both client and server, confirmed by 9
passing server tests and 17 passing client tests (26 total).

## Accessibility
Round one had correct `<label htmlFor>` pairing but no
`aria-describedby` linking errors to fields, no `aria-live` region, and
a single generic error string with no per-field distinction. Round two
implements all three per the spec, plus a labeled password show/hide
toggle.

## Edge Cases
Round one silently accepted whitespace-only credentials as a valid
login — the single biggest issue, since it looked like working
authentication in a demo but had none. Round two explicitly tests and
rejects this case on both ends.

## Review Effort
Round one produced visible output fastest, but review revealed a
critical fake-auth issue that would have shipped invisibly — the app
"worked" in casual testing while having zero real security. Round two
took longer up front (re-scaffolding after a stalled session, plus
model/tool quota interruptions across three different tools before
landing on Gemini CLI for both rounds), but ended with self-verified,
passing tests rather than a demo that only looked correct. Net,
round two was slower to produce but faster to trust — no manual
poking-around was needed to find the flaw, because the flaw wasn't
there.

## AI Mistake Caught
Round one's `/api/login` endpoint accepted any non-empty email and
password combination as a successful login, including whitespace-only
strings, and returned a hardcoded success token regardless of input.
This was only caught by manually reading the generated backend code —
the running app gave no visual indication anything was wrong.

## Scope Note
Round one's vague prompt also caused unrequested scope creep: the
tool inferred from the project README that it should build a full
agent dashboard, not just a login form, before being interrupted.