# John Graham-Cumming — Details of the Cloudflare outage on July 2, 2019

- Author: John Graham-Cumming
- Title: Details of the Cloudflare outage on July 2, 2019
- URL: https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/
- Date: 2019-07-12
- License: No open license on the page. Treated as all rights reserved. Short excerpt only.
- Stored: short excerpt (under 25 words)
- Topics: networking, systems

## Text

Unfortunately, last Tuesday’s update contained a regular expression that backtracked enormously and exhausted CPU used for HTTP/HTTPS serving.

## Why it sounds human

- The cause is one regex, named later with the pattern itself. He does not stop at 'a bad deploy'.
- Earlier he quotes his own 2010 mail, including the awkwardness of having been the customer.
- Shame is stated in plain verbs: 'We're ashamed it happened.'
- Numbers are times of day (13:42, 14:02, 14:07) and a step count (23 steps to match x=x).
