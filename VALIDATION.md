# Release validation

Ten automated tests passed:

1. Anonymous access blocked for team data and private learning routes.
2. Policy acceptance gates protected data; forged identity headers fail.
3. Temporary password change required; member admin access blocked.
4. DMs hidden from unrelated members; unrelated thread replies blocked.
5. Reports restricted to submitter and administrators.
6. Outreach attribution preserved; only administrators approve.
7. Per-user learning records isolated.
8. Disabled member and rotated owner credentials revoke existing sessions.
9. Logout and tampered-cookie behavior checked.
10. Malicious document URLs rejected; protected learning route checked.

Browser checks on a local test instance: owner sign-in, rules gate, role selection,
outreach idea submission, and team message posting succeeded. Demo records stayed
in disposable local memory and are not included in this release.

No live Cloudflare deployment, real staff credentials, real team messages or
public APW changes were performed. Post-deployment verification is still required.
