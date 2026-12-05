# American Pro Wrestling — Official Code Package v1.0
Prepared by Ashley May • December 4, 2026

This package contains two separate websites:

- `apw/`: public promotion website with red, white and blue design, venue photos,
  events, fan connections, appearance inquiries, moderation and owner management.
- `training-center/`: independent learning resource website with 64 resource
  entries, creative and movement guidance, printable workbook and budget tools.

The source and ready-built output are included. This is the downloadable release;
it has not been uploaded to your GitHub or deployed to your Cloudflare account.
Existing private review sites remain unchanged.

## GitHub upload

Unzip this package. Upload its CONTENTS to a new repository, preserving `apw/`
and `training-center/` as separate folders. Do not upload the outer ZIP file as
website source. Do not delete your other repositories or working sites.
There are no real passwords or API tokens in this package.

## Cloudflare setup — APW

Create a Worker project connected to the repository, with root directory `apw`.
Build command: `npm run build`
Deploy command: `npx wrangler deploy`
The Worker entrypoint and storage binding are declared in `wrangler.jsonc`.

1. Create a PRIVATE R2 bucket named `apw-site-data` in Cloudflare. R2 may require
   account activation; review Cloudflare's current billing terms first.
2. Confirm the Worker has the R2 binding `BUCKET` pointing to that bucket.
3. Add a secret named `ADMIN_PASSWORD` in the Worker's settings. Use a unique,
   randomly generated password at least 16 characters long. Never put it in GitHub.
4. Deploy. The public homepage needs no visitor account. Visit `/admin`; it
   redirects to `/login` for owner authentication.
5. Keep that password private. Anyone who knows it has owner-level management
   access. Rotate it in Cloudflare to invalidate existing sessions.

Optional terminal workflow from `apw/`:

```sh
npx wrangler login
npx wrangler r2 bucket create apw-site-data
npx wrangler secret put ADMIN_PASSWORD
npm run build
npm test
npx wrangler deploy
```

The management login fails closed if its secret or storage is missing. Sessions
use Secure, HttpOnly, SameSite cookies and expire after eight hours. Login attempts
and submissions have basic hourly throttling. This is one shared owner login;
separate Joe/Ashley accounts and permission roles are not part of this release.

## Cloudflare setup — Training Center

Create a SECOND Worker connected to the same repository, root directory
`training-center`. Deploy command: `npx wrangler deploy`. No build command is
needed; static assets are in `dist/`. No database or owner password is required.
Workbook entries stay in the visitor's browser; export makes a backup.

## Connect the final addresses

Both sites currently link to the private review site addresses. Once Cloudflare
provides your two real addresses, run this from the package root:

```sh
node configure-links.mjs https://YOUR-APW-ADDRESS https://YOUR-TRAINING-ADDRESS
```

Then rebuild APW and redeploy both sites. Or replace the two review addresses
in `apw/src/index.html` and `training-center/dist/index.html` using your editor.
The Jim website, Jim YouTube and Eclectic FYI links are already included.

## What management can do

Open `/admin` to add/edit/remove wrestler profiles, approved photo URLs,
participation choices, event and ticket links, cancellations, results, rivalries
and sponsors. Review fan hellos, questions, appearance inquiries and reports.
Questions are published only with explicit submitter consent and an approved
answer. Personal contact details are not exposed in the public Q&A.
Requests are stored in the private management inbox, NOT automatically emailed.
Check the inbox regularly. CSV export supports authorized follow-up.

## Before public launch

- Replace the owner-review banner when Joe approves the public edition.
- Confirm event date, door/bell times, ticket prices, ticket purchase method,
  venue accessibility, parking, concessions and visitor guidance.
- Approve roster affiliation, biographies, portraits and participation.
- Confirm permission for supplied photos and official branding.
- Review contact-form privacy wording and assign inbox responsibilities.
- Automatic email delivery, online ticket payments and paid subscriptions are
  NOT configured. No booking, sponsorship or response is guaranteed.
- Many submitted resource leads remain labeled unverified. Check current fees,
  eligibility and rights before promoting them as approved recommendations.
- Existing private-site inbox data does not automatically migrate to Cloudflare.

## Maintenance

Edit source files in `apw/src/`, then rebuild. Do not edit generated Worker output.
Keep the R2 bucket private and backed up; it contains personal contact data.
Use one editor at a time for content updates (whole-content saves use last write).
Decide and document an appropriate message retention schedule; rate-limit records
also need periodic cleanup. Before a high-traffic launch, add stronger edge rate
limits and bot protection appropriate to the deployment.

Cloudflare references:
https://developers.cloudflare.com/workers/wrangler/configuration/
https://developers.cloudflare.com/workers/configuration/secrets/
https://developers.cloudflare.com/r2/api/workers/workers-api-reference/
