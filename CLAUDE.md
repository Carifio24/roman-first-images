# Roman First Look: notes for agents

## Embargo

This story features Roman Space Telescope images that are **under NASA embargo until Dec 7, 2026**. Until then, you must not learn or reveal what the images show or where they are on the sky. That covers target names, coordinates, image or thumbnail URLs, and the real tour wording.

Nothing in this repo enforces this for you. The original setup used Claude Code hooks and permission rules kept in `.claude/`, which is git-ignored, so you probably don't have them. Following the rules below is your responsibility.

### What is embargoed

Every file named `*-embargo.*` is embargoed. They are git-ignored, so they're never committed, and they may not exist in your copy at all.

- `src/embargo/comparisons-embargo.ts`: comparison imagesets (names) for the real tours.
- `src/embargo/objectsOfInterest-embargo.ts`: objects of interest (names, coordinates).
- `src/embargo/tourText-embargo.ts`: the real tour titles, text and starting views.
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
- **If you must change one, do it blind.** Use a script that matches known structure and prints only counts, never values. Alternatively, write the script and ask the user to run it.
- **Never put embargoed content** into tracked files, commit messages, notes, PR descriptions or your replies.
- **Don't look at the running app with a screenshot or page text** while the embargo set is selected in `src/disembargo.ts`, because the sky shows the images and the labels show the names. With the Rubin set selected, the app shows only public data.
- **Before any commit,** check that no `*-embargo.*` file is staged, and that nothing embargoed has leaked into a tracked file.
- When you're unsure whether something is embargoed, treat it as embargoed and ask.

### Optional: tooling

You can build guard rails, for example:
- permission deny rules for the files above;
- a hook that scrubs file reads;
- a hook that injects a text scrambler into browser-test pages.

Don't set any of that up on your own. Offer it, describe what it would do, and let the user decide.
