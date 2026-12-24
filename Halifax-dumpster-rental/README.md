# Halifax Dumpster Rental
Extract the entire ZIP into your website folder. Open index.html in a browser or VS Code. Keep the assets directory in the same location relative to index.html. For GitHub Pages, the site files should be in the chosen publishing root. The CNAME file specifies halifaxdumpsterrental.ca.

## Before accepting live inquiries
This is a preview build: the form submits locally only and robots.txt plus the robots meta tags block indexing. No user details are sent or stored. The form includes a referral consent checkbox for previewing the flow.

1. Add a dedicated secure form submission endpoint and verify that a test inquiry reaches your chosen inbox. Do not reuse an unrelated business's form endpoint.
2. Add the actual local phone number and verify call handling if using phone leads.
3. Finalize the live privacy notice with the service operator, privacy contact, retention policy and recipient disclosure. Confirm how consent and timely referrals work before receiving real requests.
4. Replace preview text and form behavior with the working live flow, keeping the independent referral disclosure.
5. Remove noindex,nofollow from the homepage and replace the robots.txt blocker with:
   User-agent: *
   Allow: /
   Sitemap: https://halifaxdumpsterrental.ca/sitemap.xml
6. After the custom domain is reachable with HTTPS and the live form has been tested, submit sitemap.xml to Google Search Console.

Only the external links to cited public sources require internet access during a local preview.
