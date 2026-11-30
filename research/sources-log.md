# Sources log

Fetched 30 November 2026. The 43 samples that made it in are the table in `SOURCES.md`. Raw HTML and markdown sit in `research/raw/` and are gitignored.

A few fetches did not become samples:

- `aosa-nginx.html` is a 493-byte redirect to `aosabook.org/en/v2/nginx.html`, not the chapter. The Architecture of Open Source Applications index was fetched. No chapter body is stored. The index license is not used as a substitute.
- `figma.html`, `stripe.html`, `vercel.html`, and `honeycomb.html` are large app or marketing shells. No article body was extracted, so nothing from them is in the corpus.
- `honeycomb-post.html` is a Substack page. It was not turned into a sample.
- `rfc9110.html` is the RFC. It was not used as a voice sample. Government-work status was not needed, because the prose was not copied.
- `ncase.html` is a translation guide for The Evolution of Trust, not the essay.
- `mourner-blog.html` is the Simplify.js page. The sample `simplify-page` keeps a 22-word excerpt. The library is BSD. The sentences are not separately licensed on the page.

Judson Dunne's about page is `references/voice/samples/judson-about.md`, verbatim, because he asked for his own writing. The contact email on the live page is not in the file. A "10 things I've built" block did not come through the fetch, so it is not in the sample.
