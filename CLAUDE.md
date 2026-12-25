# Aisha Momand Portfolio — Project Handoff

This file is the working context for future Claude sessions. Read it before changing the site.

## Project and deployment

- Repository: `aishammd96/experiment`
- Production domain: `https://www.aishamomand.com`
- GitHub Pages source: `main`, repository root
- Former Pages URL: `https://aishammd96.github.io/experiment/`
- The custom domain was moved from `ux-portfolio` to this repository. Do not reconnect it to `ux-portfolio`.
- Local preview: `npx -y serve -l 8124 .`
- There is no build step. The site is static HTML/CSS with inline React JSX compiled in the browser by Babel.
- Preserve unrelated local files and changes, especially `.DS_Store` and the existing untracked `.claude/launch.json`.

## Main pages

- `index.html` — homepage and selected work. The headline is cut once per visit (`seenCut`) and is readable within two seconds; scrolling or pressing a key first makes the cut happen right away and a little faster, never skipping from tangled to straight (only a jump down the page does that), the coral line starts down only once every row is straight, and `ora.js` waits for it, so change those times together. On a computer the work reads like a front page (`FrontPage`): one big story, then two equal ones side by side (their titles, tags and links share rows, so keep them level), then another big one flipped to the other side, held together by one soft divider (`Rule`, always `--border-divider`, never solid navy). The dividers stay still. Keep every picture large enough to read. Every project title uses the medium size (`--text-display-md`), big story or not, so the section heading above stays the biggest thing: never set a size by hand here. Project titles are all plain navy: no accent word. Pictures are always shown whole, because the covers have words and faces near their edges. On phones it is one column of cards (`WorkCard`). Tags go in the same order everywhere: what I did, then the subject or setting, then the year, five at most, and the same list on the card and the case study page. Every card ends with “Read the case study” (`ReadIt`), on phones too, and it looks and reacts exactly like the stantec.com links below it. “Case study” is not a tag, because every project is one. On a computer, the coral line left over from the cut keeps going: it runs down the left margin, hooks around 01, 02 and 03, and at “clarity” in the footer it loops into a knot, rests a moment and pulls straight into the line under the word (`runThread`, then `pullThread`, in `cut-the-tangle.js`). The scroll draws it, so it stops when the reader stops, and it never crosses words. It is full coral by the hero and the knot and soft coral in between, so it never competes with the work or the quote bars. The design system window has live demos of the thread and the covers, made from the same code: when either changes, raise its `?v=` on `vibe-coding.html` too. Everything here plays once per visit: coming back to the page in the same tab finds the cut made, the line drawn as far as they got, the knot straight, and the covers and drawings finished (`seenHere` in `live-covers.js`). It is the only line on the page that moves. On phones there is no margin for it, so only the knot is there, and it pulls straight when it is scrolled to. Keep both clear of the form and Ora. The straight lines in the hero are strings: the cursor pulls one until it slips off and rings, and a tap plucks the nearest one. The project covers come alive once each as they are scrolled to (`live-covers.js`): the numbers land on the map, Yes and No slide in, the page is put together, the phones rise. The real cover is always underneath, and nothing moves after a jump, on the first screen or with reduced motion. The moving parts are cut out of the covers by `tools/make-live-covers.py` into `assets/covers/`: run it again whenever a cover changes, paste its table into `PARTS`, and raise the `?v=` in `live-covers.js`. The pictures at the top of the case studies do the same: Kindex and Company Guidance play their cover, and on Lay of the Land the line is drawn from “Tannery Flats” to its place (that picture is `assets/map-case/hero.webp`, cut by the same tool). Vibe Coding opens with its 3D scene, which already builds itself. There is no filter or search on purpose: four projects are quicker to look at than to filter. Think again at about ten. Under it, “More of My Work” (`MORE`) lists Aisha’s work projects, newest first, each as “From this, *to this*” with a drawing from `da-drawings.js` that moves once. They are bordered cards, two by two on a computer with their rows level, and the stantec.com link covers the whole card (`.more-link::after`), so there is still only one link in each. They grow into place as you scroll like the case study pictures (`data-settle`), but from closer to full size because they hold words. Choosing one (mouse, keyboard or press) gives the same answer as a case study: it lifts on a navy shadow, and the heading and link turn coral. The screens are not shown because they belong to the companies. Product descriptions match the linked public pages; the rest is Aisha’s own account, so do not add details or results she has not given.
- `kindex.html` — Kindex case study. Its lead picture and homepage card are `assets/kindex-cover.webp`: three app screens, kept in Kindex’s own green and purple because that is its brand, with Wanda from `da-drawings.js` on the site’s coral. Do not recolour the screens. The app screens are in `assets/kindex-screens/`: each one is rebuilt in code as an editable `.svg` (real text in Inter, vector icons) and exported to the `.webp` the page shows. The first screenshots are kept in `assets/` but unused. The original green picture is `assets/kindex-preview.png`.
- `vibe-coding.html` — How I Vibe Coded This Site case study, with a 3D hero (`vibe-hero.js`, `vibe-world.js`) and a view-only design system window (`design-window.js`, `design-window.css`). Its homepage card picture is `assets/vibe-cover.webp`, taken from the 3D hero.
- `company-guidance.html` — AI Readiness for Company Guidance case study (renamed so it does not use a workplace term; the old address only forwards here), built to match Kindex. Its drawings are stand-ins: to use a real image, add it to `assets/` and set its path in `IMAGES` near the top of the page script. The homepage card uses `assets/guidance-cover-9.webp`, made from the page’s lead drawing: remake it when that drawing changes. Keep labels and wording generic on this page: no real site names, team types or company structure.
- `lay-of-the-land.html` — Lay of the Land case study, built to match the others, for the demo in `map-demo.html`. Its pictures in `assets/map-case/` are taken from the demo, and the homepage card is `assets/map-cover.webp`, made from the numbered map, on coral so it does not repeat the navy card beside it: take them again if the demo’s look changes. “Try the demo” opens the demo in a pop-up (`Demo`), or as its own page on phones and small windows. The four decision pictures and the six before and after ones are dimmed except for the lettered parts in `MARKS`: measure those again whenever a picture is retaken. Each picture shows whole first; near the middle of the screen the rest dims, A appears, the line lights up from A, then B, once (`data-motion="marks"`). A mouse gets a magnifying glass over these pictures (`magnify`, 1.6 times); a press, tap or Enter opens the picture bigger with its notes. Both keep the shading, lines and letters (`Marks`), and on a phone it opens wider than the screen so it can be dragged around. The travelling cover (homepage to case study) was tried and dropped: the lead picture starts below the first screen, so nothing visibly travels. The guessing map uses outlines in `PLACES`, which line up with `game.webp`. The page is written for someone who has never used a map tool: it is told as Aisha’s own story, not a made-up character’s, and explains a term the first time it appears. Say plainly that it is self-directed, inspired by a work exploration that was added to a design system, scripted and not yet tested with people. It was shortened on purpose: say each thing once, and put extra detail in a `Fold` (other tools, how the test was run, the plan to test with people, the sources), never the only mention of something important. “Testing With Simulated Users” (`Change`, `Marked`) has three insights, all about how the map and the chat work together, each tied to a Nielsen usability principle: in order of impact: show which place the answer is about, use the whole description, give the same facts on the map and in the chat. The results are a before and after table (`.rounds`) and the limits are three short cards right under it. Each insight is one short paragraph (what happened, then what changed) beside “Why it’s first”, in words a first-time reader follows: no separate summary cards. Ora is scripted, so never present a gap in the script as a finding about AI: say what a real AI should do instead. Keep small demo fixes and the report out of it. It shows before and after pictures (`assets/map-case/test-*.webp`), dimmed and lettered with the magnifying glass exactly like the decision pictures (`Marked`): measure `MARKS` again if one is retaken, and never retake the “before” ones, because that version is only in git history (`02b0942`). Always call them simulated users, keep the limits beside the results, and never add quotes, ratings or percentages from them. The page and the demo’s small print must make clear that this is Aisha’s own version, and that the work version is not hers to share. Do not name the workplace, and do not add a claim or number without a source.
- `map-demo.html` — “Lay of the Land”, a working prototype of a conversational map with Ora as the guide. Linked from its case study and marked `noindex`. The city and data are made up and the answers are scripted: keep it free of any workplace names, branding, imagery or data. All code is in the one file, including copies of Ora’s poses and the logo, so it can run on its own. The land and water use natural colours (greens, soft blue, stone), and brand colours are kept for the interface: butter for highlights and main buttons, coral for high risk, the send arrow and the lines that join chat to map. The map layer choices are navy circles, never red, because red means high risk. For the same reason the main buttons (`.chip.start`, `.btn.go`) are butter with a coral shadow, like “Try the demo”; only the send arrow stays coral. The chat hides and opens with one small panel icon at the left of the header, always in the same spot and yellow while the chat is hidden (`#panel`). On phones the chat is a sheet over the map with three stops: low (just the question box), half and full (`stopAt`, `heights`). It follows the finger from anything that doesn’t scroll, and pulling the messages down from their top lowers it. A slow swipe past a thumb’s width moves one stop, and a flick goes the way it was thrown. Every stop also works by tap (the handle, and the button at its right) and arrow keys, so never make one swipe-only. Below half the map grows; above half it stays still and is covered. While someone types, the page shrinks to fit above the keyboard. iPhones also slide the page up to show the box, sometimes a moment later, so the page follows by the same amount (`fitKeys`, `--pan`): without it the box jumps to the top. Test browsers have no keyboard, so check any change here on a real phone. A selection is only ever one navy outline, with everything else softened: no fill colour, because the map’s colours mean data. Suggested questions show in one place at a time, two at most (`suggest`): around the selected place, or above the chat box when nothing is selected. Ora’s welcome offers two things only: “Show me around” (the tour) and “Try a task” (`startTask`, `solved`). The task is the one the case study explains, it can be finished on the map or in the chat without typing (“Ask Ora” asks the question for them, “Use the map” says what to tap), and afterwards Ora shows the way they didn’t use. Offer little, but never block or grey out the rest: in testing, dead controls read as broken. The city report still works if someone asks for it, but nothing suggests it. The name tag and questions must never cover the place. The joining line must steer around controls (`around`). From the tests with simulated users: a place’s card always says its flood risk, then the number for the layer that is on (`facts`); a general question about a place keeps the layer someone chose (`keep`); “where the river meets the bay” and “near the highway, bottom left” are understood (`mouth`, `sideOf`), and a “which of these” question is answered for all the places that fit instead of asking back; closing a place returns to the view from before it was chosen, unless the map was moved by hand (`back`); the whole city button lets go of the place; and “Who’s most at risk?” names the place with its number. When an answer comes down to one place (`hold`, and any answer about a group), the line from its name stays as long as the answer does, on phones too; pointing at another name borrows it, then it goes back (`held`, `rest`). The report opens with where to start (`crowd`), and is always called a city report and never tagged with the selected place. An answer’s source sits above its table so it is seen without scrolling. On phones the Map layer list closes when a place is chosen or an answer arrives. Ora is the AI: her face and name lead every answer, and the card she sits on says what she is doing. The conversation moves forward: `TOPIC` holds each topic’s button words and Ora’s closing question, and `PATHS` the order. Her closing question is always about the first button, “yes” does it, and nothing already covered is offered again. Typed questions go through `route` then `answer`: when either changes, check the button paths and a wide list of typed questions for every kind of selection (none, one high, moderate and low place, a group). A question about the whole city lets go of the selected place (`wide`), “Compare nearby” keeps it and uses the places that share a border (`nextTo`), and a number or name typed after “Which one do you mean?” counts as choosing it (`meant`). If Ora has no data for something, she says so. The tour and the task are part of the conversation: choosing one is said by the person, and Ora answers in the chat (`speak`), with earlier steps left as plain messages. Never put them in a box over the chat or the map. The question box stays visible and working throughout, on phones too: never hide or disable it. If someone asks something else partway, the step moves below the answer. The guided tour is `TOUR`: each step moves on when the person does the thing, so if an interaction changes, check its step still finishes. The research behind each decision is in `IDEAS`; do not add claims there without a source.
- `about.html` — about Aisha and Ora. Every picture on the messy desk (`BIG` in `messy-desk.js`) opens in the same large window, and the arrows go through all six.
- `resume.html` — resume
- `contact.html` — contact form that emails Aisha
- `play.html` — redirects old links to `contact.html`

The navigation button, “Let’s Connect,” opens `contact.html`. Every other page has the same contact form in its footer.

## Design system

The shared system lives in:

`_ds/aisha-momand-design-system-ae68735d-cf1b-4595-a743-23d3395d1e32/`

Important files:

- `tokens/colors.css`
- `tokens/typography.css`
- `tokens/spacing.css`
- `tokens/motion.css`
- `styles.css`
- `effects.css` and `effects.js` — the custom cursor, scroll motion, reduced motion and case study type sizes, loaded by every page. Mark a container with `data-motion-root` and its words fade in once on scroll. Nobody ever waits for words: the first screen, and whatever is on screen after a jump or a very fast scroll, is simply there. Times and curves come from `tokens/motion.css`, never by hand, and hover lifts go inside `@media (hover:hover)`. Mark a big, still picture with `data-settle` and it grows gently into place, moved by the scroll itself: it is never hidden, so nobody waits to see it. Leave `data-settle` off anything people drag or play with, and off charts, whose own motion explains the data. Menus, windows and same-page links also live here. A menu uses `useMenu()`, stays in the page while closed, and closes with Escape. A picture or window opens with `openDialog(dialog, whatWasPressed)` and closes with `dialog.leave()`, never `close()`, so it goes back to where it came from. The decision pictures on Lay of the Land have a magnifying glass and an “Expand” button above them at the right, never on the picture (`magnify`, `.look`, `.look-sign`). The workshop map on Kindex is a plain picture on purpose: its writing is too soft to enlarge. Opened pictures sit on navy, never black, with the butter close button. Same-page links glide when close and jump when far. See the notes at the top of `effects.js`. The live demo is under Motion in the design system window (`design-window.js`): keep the two the same. Raise `?v=` on every page when either file changes.
- `_ds_bundle.js` for the shared React components used by the pages

Visual direction:

- Warm editorial brutalism: strong navy rules, compact hard-edged controls, offset shadows, coral actions, butter highlights.
- Cormorant Garamond is the display typeface; Inter is the body/interface typeface.
- Use the shared fluid type scale. Mobile should preserve the desktop hierarchy at a smaller scale rather than inventing a separate hierarchy.
- Mobile page gutters are approximately `20px`.
- Keep numbering badges, navigation spacing, action treatments, and heading levels consistent between pages.
- Avoid decorative blobs. Gradients should be restrained and structural rather than floating decoration.
- Keep the custom cursor working on every page.
- The global navy footer contains the contact form (except on `contact.html`), LinkedIn, the copyright line, and the dry-humour signoff.

## Logo

`assets/logo-mark.svg` is one curl that is also a lowercase “a”. It sits next to the name in every header and on the resume, always in navy, always without a face. On hover, press or keyboard focus Ora’s ears (`assets/logo-ears.svg`, same units as the mark) pop up behind it; the rules are in `effects.css` under “Logo”. The resume document and print keep it plain. The browser tab icon (`assets/favicon.svg`, `assets/icon-180.png`) is the version with ears. The older line-art marks (`logo-mark.png`, `logo-mark-resume.png`) are kept but unused.

## Ora the cat

`ora.js` draws Ora in code and runs on every page. On `index.html` and `about.html` she follows the cursor along the bottom of the screen (taps and scrolling on a phone) and hops onto the nearest button marked `data-ora-seat` when things go quiet. On the other pages (`data-stay` on the script tag) she only sits on the bottom button, or on the footer’s edge if there is none. Keep about 100px clear above a seat so she covers no words, and end each page with at least 110px between its last content and the footer, so the “Call Ora back” button and her ears never crowd it. She can be petted (a “Pet me” tag shows on hover; what she says clears after two seconds) or sent away for the visit, and then she walks to the “Call Ora back” button on the footer’s edge and ducks behind it until she is called. On the Contact page she sleeps on the Send button, and after a successful send she sits above the thank-you with the letter in her mouth; she is never on the form’s fields. Where she stays put she is positioned on the page, not pinned to the screen, because a phone keyboard shifts pinned things; on the other pages she hides while someone types on a phone. She is always layered below the top navigation bar, never over it. While the 2004 bar is up she stands on top of it. With reduced motion she only sits. When she sits she faces you, so her paws point forward (`paw` in `ora.js`); only the walk uses the side-on legs. `map-demo.html` has its own copy, and she is also in the pictures `map-cover`, `map-case/ask`, `hero` and `line`, `share-home`, `share-map`, and `ds/ora-sit` and `ora-mail`: change them all together.

## Contact page

The form asks for name, email and message. It is one shared component, `ContactForm` in `_ds_bundle.js`, used by `contact.html` and by the footer on every other page. Do not rewrite the footer’s HTML from a script: that disconnects the form.

- Recipient: `aisha.momand1@gmail.com`
- Service: Web3Forms, with a hidden spam trap and a 15 second limit. The access key in `_ds_bundle.js` is public by design. FormSubmit was dropped because it stopped answering.
- Errors appear beside each field and fade in, never shake. The Send button never changes width, and the thank-you keeps the form’s height so the page doesn’t jump. If sending fails, the message stays in the form and the page offers the email address.

## AI-sha (paused)

AI-sha is off the site for now. The full chat page, the homepage bubble and the handoff notes for both are on the `archive/ai-sha` branch. To bring it back, restore `play.html`, the `.aisha-bubble` link and styles in `index.html`, and the AI-sha sections of this file from that branch.

The Cloudflare Worker `ai-sha-api` is separate from this repository and was not changed.

## Voice and content

- Warm, grounded, personal, and professional.
- Sound like a thoughtful 30-year-old woman from Toronto.
- Use “I” and “my,” not third-person references to Aisha.
- Natural phrases such as “Hmm,” “Honestly,” or “For me” are acceptable when used sparingly.
- Prefer direct, human language over corporate filler.
- Dry humour is welcome, especially around Ora or the footer, but do not overdo it.

### Writing case studies

How Aisha wants every case study explained. The same rules are in her design system’s brand book.

- Write it the way she would explain it to someone in an interview: first person, normal sentences, her real reason for making it.
- Tell what really happened. No made-up characters, and no invented feelings, quotes or results.
- Imagine a reader who has never seen the project. Say what something is before saying what was wrong with it.
- For a problem: what happened, what changed, and why it mattered.
- Say each thing once. Let labelled pictures do the explaining, and fold extra detail away behind a clear heading.
- Lead with what matters most, and say how it was ranked.
- Say what is not known: who did not test it, what was scripted, what was AI.
- It should not sound like AI: no slogans, no strings of short dramatic sentences, no “not this, but that” drama, no clever headings. Read it out loud, and rewrite anything she would not say.

## Change and verification checklist

Before publishing:

1. Run `git diff --check`.
2. Test desktop and mobile layouts.
3. Test the contact form: empty fields, a bad email address, a successful send and a failed send, all with Web3Forms stubbed.
4. Do not send a real test email unless explicitly requested.
5. Stage only files related to the requested change.
6. Push `main` to publish through GitHub Pages.
7. Verify the production page through `https://www.aishamomand.com`.

## Current intentional decisions

- `experiment` is the production repository despite its name.
- “Let’s Connect” replaces separate Contact and Play navigation destinations.
- No decorative blobs.
