# Email buttons

A `mailto:` link does nothing visible on a computer with no mail app set up.

Both email buttons (Contact page and the home page's contact planet) now:
1. Copy `johnzilka@gmail.com` to the clipboard.
2. Open the mail app, as before.
3. Show a short notice just above the button: "Email address copied". If copying fails,
   the notice shows the address itself, stays longer, and its text can be selected.

One module, `src/email.js`, serves both buttons. The notice is attached to the page body
and kept inside the screen edges, so a narrow panel or phone cannot clip it.
