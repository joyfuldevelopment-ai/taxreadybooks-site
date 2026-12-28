# TaxReady Books website

A simple static website for gettaxreadybooks.com. Plain HTML, CSS and
JavaScript, no build step. Any AI tool (Muse, Claude, ChatGPT) or any
person can edit these files, and Cloudflare Pages deploys the folder as-is.

Files:

- `index.html` - homepage copy, structure and SEO metadata
- `behind-on-quickbooks.html` - article: 7 signs books are not tax-ready
- `quickbooks-cleanup-cost.html` - article: cleanup costs in 2027
- `stripe-paypal-quickbooks-mismatch.html` - article: processor payout matching
- `1099-vendor-cleanup-checklist.html` - article: vendor cleanup checklist
- `styles.css` - all the styling
- `script.js` - the application form logic, including the form endpoint
- `favicon.svg` - the site icon
- `robots.txt` - tells search engines the site can be indexed
- `sitemap.xml` - lists the homepage and articles for search engines
- `README.md` - this guide

## Step 1: Put the site on GitHub

GitHub is where the master copy of the website lives. You own it.

1. Go to https://github.com and sign in.
2. Click the **+** in the top right, then **New repository**.
3. Name it `taxreadybooks-site`. Keep it **Private** or **Public**, either
   works for hosting. Do not tick any of the "initialize" options.
4. Click **Create repository**.
5. On the next page, click **uploading an existing file**.
6. Drag in the files from this folder: `index.html`,
   `behind-on-quickbooks.html`, `quickbooks-cleanup-cost.html`,
   `stripe-paypal-quickbooks-mismatch.html`,
   `1099-vendor-cleanup-checklist.html`, `styles.css`, `script.js`,
   `favicon.svg`, `robots.txt`, `sitemap.xml`, `README.md`.
7. Click **Commit changes**.

Your website code is now in your GitHub account.

## Step 2: Connect the form so applications reach your inbox

The form needs a free form service to deliver applications to
hello@gettaxreadybooks.com.

1. Go to https://formspree.io and create a free account with
   hello@gettaxreadybooks.com.
2. Create a new form and copy the endpoint URL it gives you. It looks
   like `https://formspree.io/f/abcdwxyz`.
3. In GitHub, open `script.js`, click the pencil icon to edit, and paste
   the endpoint between the quotes on the `FORM_ENDPOINT` line near the
   top.
4. Click **Commit changes**.

Until this step is done, the form politely asks people to email
hello@gettaxreadybooks.com instead, so no application is ever lost.
Tally (https://tally.so) is an alternative if you prefer it, but Formspree
works with this form as-is.

## Step 3: Host it on Cloudflare Pages

Cloudflare Pages hosts the site for free and republishes it automatically
every time the GitHub files change.

1. Go to https://dash.cloudflare.com and sign in.
2. In the left menu, open **Workers & Pages**.
3. Click **Create**, then choose the **Pages** tab, then
   **Connect to Git**.
4. Authorize GitHub when asked, and select the `taxreadybooks-site`
   repository.
5. On the build settings screen, leave everything empty or default:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: leave blank, or `/` if it insists
6. Click **Save and Deploy**.

After a minute, Cloudflare gives you a temporary address ending in
`.pages.dev`. Open it and check the site looks right. This address is
only for checking, clients will use your real domain in Step 4.

## Step 4: Connect gettaxreadybooks.com

This makes your domain the real address of the site, with no redirect to
any other URL.

1. In Cloudflare, open your Pages project, go to **Custom domains**, and
   click **Set up a custom domain**.
2. Enter `gettaxreadybooks.com` and follow the prompts. Cloudflare will
   tell you exactly which DNS records to add.
3. Also add `www.gettaxreadybooks.com` the same way, so both addresses
   work.
4. Add the DNS records where Cloudflare tells you. If Cloudflare asks you
   to move the domain's nameservers to Cloudflare, do that in Spaceship:
   open the domain, find **Nameservers**, and paste in the two nameservers
   Cloudflare shows you. Your hello@gettaxreadybooks.com inbox keeps
   working as long as the email (MX) records are copied into Cloudflare
   DNS, and Cloudflare usually detects and imports them during setup.
   Check that the MX records exist in Cloudflare DNS before finishing.
5. Wait for Cloudflare to show the domain as **Active**. This can take
   from a few minutes to a few hours. The HTTPS certificate is automatic
   and free.

From then on, gettaxreadybooks.com shows the site directly.

## Making changes later

- Edit a file in GitHub (pencil icon), commit, and Cloudflare republishes
  the site automatically in about a minute.
- Or ask any AI tool to edit the files: paste in `index.html` or
  `styles.css`, describe the change, and paste the result back into
  GitHub. The site has no build step, so what you see in the files is
  exactly what gets published.
- Homepage copy changes live in `index.html`. Article copy lives in
  the four article HTML files. Colors and layout live in
  `styles.css`. The form endpoint lives at the top of `script.js`.

## Notes

- Prices on the page: diagnostic $149, cleanup $599 / $999 / $1,799,
  1099-ready add-on $299, monthly check $199/month.
- Contact email on the page: hello@gettaxreadybooks.com.
- Do not use QuickBooks in the domain or business name. Descriptive copy
  like "QuickBooks cleanup services" is fine and is already on the page
  for search.
