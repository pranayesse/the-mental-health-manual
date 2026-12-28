# The Mental Health Manual

[Read the manual](https://pranayesse.github.io/the-mental-health-manual/)

An illustrated, India-focused sister project to Perception Lab. Fifteen educational guides and a dedicated urgent support page. AI-assisted content and artwork. Independent clinical review pending. Never submit personal health information in public issues.

## Local development

Run `python3 build.py` from the repository root, then `python3 -m http.server 8000`. No runtime dependencies or database. Commit the generated HTML and sitemap alongside source changes. GitHub Pages serves main from the root.

Guide rows in guides.txt use pipe-delimited fields in this order — slug, name, section, title, introduction, vignette, three pairs of heading and description, question, two explanatory paragraphs, next step, conversation example, source indices and related guide indices. Indices are zero-based. Preserve the order of sources.txt and the image numbering. Before publication verify links, local contacts, instrument wording and score boundaries. If the host changes, update base in build.py and regenerate.

The site uses no analytics. The screening forms do not submit answers to a server. For emergencies in India call 112.
