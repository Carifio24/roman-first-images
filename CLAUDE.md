# Roman First Look: notes for agents

## Embargo

This story features Roman Space Telescope images that are **under NASA embargo until Dec 7, 2026**. Until then, you must not learn or reveal what the images show or where they are on the sky. That covers target names, coordinates, image or thumbnail URLs, and the real tour wording.

Nothing in this repo enforces this for you. The original setup used Claude Code hooks and permission rules kept in `.claude/`, which is git-ignored, so you probably don't have them. Following the rules below is your responsibility.

### What is embargoed

Every file named `*-embargo.*`, and everything in `src/embargo/`, is embargoed. Since Dec 5, 2026 the team commits them to the private GitHub repo (they used to be git-ignored), so they're in your checkout and in the git history. That changes where they're stored, not who may read them: every rule below still applies until Dec 7, 2026.

- `src/embargo/comparisons-embargo.ts`: comparison imagesets (names) for the real tours.
- `src/embargo/objectsOfInterest-embargo.ts`: objects of interest (names, coordinates).
- `src/embargo/tourText-embargo.ts`: the real tour titles, text and starting views.
- `src/embargo/imageInfo-embargo.ts` and `src/embargo/footprints/`: Tell Me More write-ups and footprints for the real images.
- `public/image?-embargo.wtml` and `public/comparisons-embargo.wtml`: the real image WTMLs.

Treat these as sensitive too, even though they're committed:

- `src/tourIndex.ts`, `src/tourText.ts` and `src/tour/tourA.ts` … `tourF.ts` are the real tours' code. They should hold no names or coordinates, only structure, and they import the embargo files. Don't add embargoed content to them.
- Any WTML whose name doesn't end in `-rubin`.

### What is not embargoed

- `src/rubin/*-rubin.ts`, `public/*-rubin.wtml` and `src/tour/tourRubinA.ts` / `tourRubinB.ts`: public example tours built from the earlier Rubin First Look images. Read and change them freely.
- `src/disembargo.ts`: the switch between the two sets. Everything else imports the swappable pieces from it. Switch by swapping which of its two blocks is commented out. Leave it on the Rubin block unless the user says otherwise.
- All the other app code: `RomanFirstLook.vue`, `src/components/`, `src/tour/tourActions.ts`, `types.ts`, and so on.

### Your responsibilities

- **Don't read embargoed files**, and don't print them, `grep` them, `cat` them or diff them. That includes broad searches such as `grep -r src` or `git diff` that would show their contents. Exclude them explicitly.
- **Git shows them now that they're committed.** Plain `git diff`, `git show`, `git log -p`, `git grep`, `git stash show -p` and merge or conflict output all include these files. Always exclude them with pathspecs, for example `git diff -- . ':!src/embargo' ':!*-embargo.*' ':!src/tourIndex.ts' ':!src/tour/tour[A-F].ts'`.
- **Merge conflicts in embargoed or sensitive files** are the user's to resolve. Alternatively, fix them blind with a script that prints only counts.
- **If you must change one, do it blind.** Use a script that matches known structure and prints only counts, never values. Alternatively, write the script and ask the user to run it.
- **Never put embargoed content** into files that aren't embargoed, commit messages, notes, PR descriptions or your replies.
- **Don't look at the running app with a screenshot or page text** while the embargo set is selected in `src/disembargo.ts`, because the sky shows the images and the labels show the names. With the Rubin set selected, the app shows only public data.
- **Before any commit,** check that nothing embargoed has leaked into a file that isn't embargoed, a commit message or a PR description. Committing the embargoed files themselves is fine, but only to the private repo. Never push them to a public remote or fork before Dec 7, 2026.
- When you're unsure whether something is embargoed, treat it as embargoed and ask.

### Optional: tooling

You can build guard rails, for example:
- permission deny rules for the files above;
- a hook that scrubs file reads;
- a hook that injects a text scrambler into browser-test pages.

Don't set any of that up on your own. Offer it, describe what it would do, and let the user decide.
