# The Mental Health Manual

An illustrated guide to mental health for readers in India. Explore everyday experiences, find words for a conversation and learn where to ask for support.

**[Open the manual](https://pranayesse.github.io/the-mental-health-manual/)** · [Find help in India](https://pranayesse.github.io/the-mental-health-manual/help.html) · [Editorial policy](https://pranayesse.github.io/the-mental-health-manual/about.html)

![A boy reading beside a white egret in the Western Ghats](cover.webp)

## Start reading

| If you’re looking for… | Start here |
| --- | --- |
| Signs of anxiety and physical sensations | [Anxiety body map](https://pranayesse.github.io/the-mental-health-manual/anxiety.html#body) |
| Changes in motivation or enjoyment | [Depression](https://pranayesse.github.io/the-mental-health-manual/depression.html) |
| Physical contributors to mood and energy | [B12, thyroid and sleep](https://pranayesse.github.io/the-mental-health-manual/physical-health.html) |
| A way to start talking | [Conversation starters](https://pranayesse.github.io/the-mental-health-manual/#conversations) |
| Private adult screening tools | [GAD-7 and PHQ-2](https://pranayesse.github.io/the-mental-health-manual/checks.html) |
| Urgent support | [Self-harm and suicide support](https://pranayesse.github.io/the-mental-health-manual/self-harm.html) |

## What’s inside

The 30 guides cover anxiety, depression, panic attacks, grief, anger, ADHD, autism, dyslexia, OCD, trauma, bipolar disorder, psychosis, physical health, abuse and alcohol dependence.

The second set of guides covers insomnia, social anxiety, workplace burnout, loneliness, eating disorders, postnatal depression, exam stress, body dysmorphia, self-esteem, stress, agoraphobia, self-compassion, nicotine withdrawal, dementia and specific phobias.

## Free resources

[Open Resources](https://pranayesse.github.io/the-mental-health-manual/resources.html) to follow a one-minute breathing exercise, work through five senses, draft a message, print a first-visit checklist or find free comics, recordings and workbooks. Tap an island to move the egret, tap the water to attract fish, or select a title to open an activity. Surprise me opens one at random. Use the arrows to switch activities or Escape to return to the gallery. The bookshelf filters by reading, listening or practice. The page is excluded from Analytics. Copying a message places it on the device clipboard. The site sends nothing on the reader’s behalf.

## Support directory

[Get Help](https://pranayesse.github.io/the-mental-health-manual/help.html) groups Indian resources by need. It includes telephone and WhatsApp counselling, services for students and older people, tobacco and substance use helplines, government teleconsultations, outpatient care, safety services and questions to ask before visiting a clinic. Check coverage, hours and fees directly with the provider. A separate urgent support page is accessible from every footer.

Each guide pairs a fictional scene with expandable explanations, practical next steps, words a reader can borrow and linked sources. The white egret marks conversation prompts. Explore six illustrated islands at a time. Tap the artwork to fly between islands and choose a title to read. Swipe to change maps, use the arrow buttons, or choose Show all. Search and category filters work across the full library.

## Editorial scope and safety

The English-language first edition uses AI-assisted writing and illustrations. It has not received independent clinical review. Examples and questionnaires are educational and cannot diagnose a condition or assess immediate safety. For immediate danger in India call **112**. For mental health support, call **Tele-MANAS on 14416**.

Sources include WHO, NIMH, NHS, Indian government publications and the questionnaire references. Check the original source and regional relevance before changing guidance. Update the source check date only after rechecking the material.

## Privacy and Google Analytics

The manual has no sign-in, advertising or backend database. Guide searches and screening responses remain in the browser. Browser history and GitHub Pages access logs may still contain visited URLs.

- The dedicated GA4 web stream uses measurement ID `G-G87ZY927VS`. This public identifier is not a credential.
- Readers can allow or decline analytics. The footer control reopens that choice. The site remembers analytics and sound preferences in local storage.
- After opt-in, `privacy.js` loads a dedicated frame with no referrer. `measure.html` requests one custom `manual_visit` event per eligible page load with a section of **Home** or **Reading**. The frame uses a generic location and receives no search text, guide name, answers or scores.
- Self-checks, the help directory, self-harm, abuse, trauma, psychosis, alcohol, eating disorders, postnatal depression, exam stress, body dysmorphia, nicotine withdrawal and dementia pages are excluded. Enhanced measurement is disabled on the stream. Keep it disabled.
- Counts reflect consenting visits on eligible pages. They cannot measure interest in individual conditions. For testing, compare GA4 Realtime with browser requests after opting in. Check again after declining.

## Accessibility and sound

The guides render as static HTML. Native disclosures work without JavaScript. Keyboard focus, reduced motion, responsive layouts and screen-reader labels support different ways of reading. Ambient sound is off by default. Turn it on with the header control. The browser remembers an explicit choice and may require a tap to resume playback.

## Local development

Python 3.10 or newer is sufficient. Run these commands from the repository root.

```sh
python3 build.py
python3 verify.py
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). The measurement frame only loads the Google tag on the production host.

## Project structure

| File | Purpose |
| --- | --- |
| `build.py` | HTML templates, guide rendering, SEO metadata and sitemap |
| `guides.txt`, `sources.txt` | Guide records and reference URLs |
| `sections.txt`, `map.txt` | Homepage reading sections and anxiety body map |
| `toolkit.txt`, `tools.js` | Resource page, tools and reading list |
| `resources.txt` | Support directory and provider links |
| `app.js`, `style.css` | Search, scoring, sound, navigation and layout |
| `privacy.js`, `measure.html` | Consent and optional analytics |
| `verify.py` | Static page, asset, link and metadata checks |
| `*.webp`, `icon.svg` | Cover, editorial illustrations and site icon |

## Editing a guide

Edit the source files and regenerate the site. Each pipe-delimited row in `guides.txt` contains a slug, name, category, title, introduction, vignette, three heading and description pairs, question, two explanatory paragraphs, next step, conversation prompt, source indices and related guide indices.

Indices start at zero. Preserve source order, illustration numbering and related links. When adding a guide, check the card captions, search terms, guide count, sitemap, tracking exclusions and special handling for urgent support.

## Search and sharing

Public pages have canonical URLs, descriptive titles, descriptions, Open Graph metadata and JSON-LD. The guide collection links to individual articles. Each article includes citations and a breadcrumb trail. [The XML sitemap](https://pranayesse.github.io/the-mental-health-manual/sitemap.xml) lists public reading pages only. The measurement frame is marked noindex.

## Testing and publishing

1. Build and run the verification script. Check the resulting diff.
2. Test search, filters, sound, deep links, questionnaire scoring, reset and consent on phone and desktop widths. Use synthetic answers.
3. Commit generated HTML and the sitemap alongside source edits. GitHub Pages serves the root of `main`.
4. Check the Pages deployment and open the live site. If the domain changes, update the generator, measurement host and cookie path, stream URL, verification script and public links.

## Corrections and contributions

[Open an issue](https://github.com/pranayesse/the-mental-health-manual/issues) with the page URL, the passage in question and a reliable reference. Please keep personal medical information out of public issues. This repository is not monitored for urgent requests.

A sister project to [Perception Lab](https://perceptionlab.pranaymokida.xyz/).
