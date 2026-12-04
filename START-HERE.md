# APW Team Center v1.0 — START HERE
Prepared by Ashley May • December 4, 2026

A completely separate employee/team training and messaging site. This package
DOES NOT replace the public APW website or share its private storage. It is code
ready for your GitHub and Cloudflare setup; it is not deployed to your account.

## What is included

- Individual team accounts created by administrators; no public registration.
- Owner, administrator and member access; temporary passwords must be changed.
- Community rules acceptance, with the agreed Respect People, Protect Their Work
  policy and a private reporting/review process. No public targeting or retaliation.
- 16 role pathways and 16 mapped learning references, plus the earlier 64-entry
  creative/career library. Some provider references overlap across roles. Source
  checked dates and unresolved research leads remain clearly labeled.
- Personal learning review markers and notes saved to the signed-in account.
- Team channels, management announcements, replies and participant-only DMs.
- Private community outreach board with submitter attribution, contributor credit,
  discussions, proposed budgets, accessibility needs and management review status.
- Management-posted schedules, run sheets, instructions and external document links.
- Private reports visible to the submitter and administrators.
- Disabling accounts, resetting temporary passwords and revoking sessions.

No public outreach feed is enabled. Even an internally approved idea is private.
Someone authorized must separately approve and post any public announcement on
APW. Approval here does not authorize spending, contracts, bookings or partners.

## 1. New GitHub repository

Create a PRIVATE repository named `apw-team-center`.
Unzip this package and upload the CONTENTS of the APW-Team-Center-v1.0 folder:
`src`, `scripts`, `tests`, `dist`, `package.json`, `wrangler.jsonc` and the guides.
Do not upload the ZIP itself as source. Keep the public APW repository unchanged.

## 2. Separate private storage bucket

In Cloudflare, create a NEW R2 bucket named exactly:

`apw-team-private-data`

Leave public access OFF. Do not use `apw-site-data`, which belongs to the public
APW website. The code expects the binding name `BUCKET`, mapped to this new bucket.
R2 account activation and hosting usage may have billing implications; check your
account's current allowances and settings.

## 3. Create the new Cloudflare Worker

Connect a NEW Worker to the NEW GitHub repository.

| Setting | Value |
|---|---|
| Worker name | `apw-team-center` |
| Root directory | Repository root (blank or `/`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

These names must match `wrangler.jsonc`. This is a Worker, not a static-only Pages
upload: private routes, messaging and individual accounts require the server.

The build makes `dist/worker.mjs`, which embeds the frontend and resource files.
No application dependency installation is required for the build or tests. Wrangler
is invoked by `npx` when deploying.

## 4. Set the separate owner secret

Open this NEW Worker's Settings → Variables and Secrets. Add:

- Type: Secret
- Name: `ADMIN_PASSWORD`
- Value: a unique, randomly generated password with at least 16 characters.

Never put that value into GitHub or send it through chat. Deploy after adding it.
Use a separate owner secret for this site. Changing it invalidates owner sessions.

## 5. First sign-in

Open the new Worker address. It should show a login screen, NOT the team content.
Sign in using username `owner` and your configured secret. Read and accept the
community rules, then open Administration to create an individual account for
Joe, yourself and each authorized member. You can give a trusted account admin
access; administrators can create users, change access and review reports.

Each team member signs in with their assigned username and temporary password,
changes it to a personal 16+ character password, then accepts the rules. Share
initial credentials privately. There is no public sign-up or email reset flow.
If a member forgets a password, an administrator resets it in Administration.

The owner login is a bootstrap/recovery account. Keep its secret restricted and
use separate named accounts for ordinary team work.

## 6. Before real team use

- Verify that signed-out visitors cannot open team messages or learning resources.
- Test with TWO member accounts: send a DM and confirm an unrelated member cannot
  see it. Confirm that reports stay out of ordinary team channels.
- Test account disabling and temporary password reset with test accounts first.
- Add actual APW procedures, schedules and supervisor contacts. Starter learning
  paths do not certify anyone for ring work, electrical work, rigging, security,
  medical care or other assigned duties.
- Decide who reviews concerns and event proposals, and set response expectations.
- Agree on account removal, record retention and backups with APW management.
- Have the privacy/community policy and any ownership agreements reviewed for
  the real workplace. This package makes no claim that domains patent ideas.

## How team messaging works

Choose a channel, then write a message. Only admins post in Announcements.
Select a person in Send to for a direct message. The My direct messages channel
shows your own direct messages. Replies stay within their original conversation.
Use Refresh or change channels to fetch new messages. There are no email/SMS
notifications, push notifications, live typing indicators or video calls.

Messages are not end-to-end encrypted. The application limits who sees a DM, but
administrators controlling storage can access stored records. Do not put medical
records, banking/payment information, passwords or highly sensitive details here.

## Learning records and workbook

The main training section stores review markers and notes in the signed-in
account's private record. These are self-recorded learning notes, not credentials
or supervisor sign-off.

The broader creative/career workbook saves in this browser, separated by account.
It does not synchronize between devices. Export a backup before changing devices.
Shared browser users with device access can inspect browser storage; avoid private
personal details in that workbook. External learning providers set their own
account requirements, content licenses and fees.

## Outreach and reporting

Outreach proposals are visible to the authorized team. Share only information
appropriate for that audience. Preserve collaborator credit. Statuses include
submitted, under review, approved internally, planned, completed and declined.

Reports stay with their submitter and admins. A report may include a snapshot of
an accessible message; do not add unnecessary personal data. An admin can post a
private review response. Account restrictions and message removal are manual,
not automatic findings of misconduct. No public accusation list is provided.

## Build and test locally

Requires a current Node.js runtime with Web Crypto and Fetch support (tested with
Node 24). From this folder:

```sh
npm run build
npm test
```

Optional Cloudflare terminal deployment:

```sh
npx wrangler login
npx wrangler r2 bucket create apw-team-private-data
npx wrangler secret put ADMIN_PASSWORD
npm run build
npx wrangler deploy
```

You can use `npm run dev` with Wrangler for local testing. Local R2 data is separate
from the hosted bucket. Use a local-only `.dev.vars` file for a local-only owner
password; never commit it. The test file contains explicitly fake fixture
passwords. None is a production default.

## Limitations and maintenance

This v1 supports small teams using R2 records. Lists are bounded to 5,000 records
per collection and whole-record edits use last-write-wins behavior; coordinate
simultaneous edits. Passwords use salted PBKDF2 hashes, never plaintext storage.
Session cookies are Secure/HttpOnly/SameSite and expire after eight hours. Account
password resets and disabling invalidate that account's existing sessions.

Basic application rate checks are not an atomic edge defense. Before high-volume
use, add Cloudflare rate limiting/bot protection appropriate to the deployment.
There is no MFA, audit log, automated retention job, public API integration,
attachment upload, automatic email delivery or legal ownership assignment.

Site administrators should periodically remove expired sessions and old rate
records, apply the agreed message retention schedule, back up the private bucket,
and review active accounts. Keep cloud credentials restricted. R2 records are
private only while the bucket stays private and access controls are maintained.

Official deployment references:
https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
https://developers.cloudflare.com/workers/configuration/secrets/
https://developers.cloudflare.com/r2/buckets/create-buckets/
