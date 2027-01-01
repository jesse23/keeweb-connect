# Keyboard shortcuts

Suggested defaults (Chrome applies them on a fresh install or when a command is new, and leaves a
key unbound if it conflicts with another extension or a browser shortcut):

| Command                    | Windows / Linux | macOS             |
| -------------------------- | --------------- | ----------------- |
| Insert username            | Ctrl+Shift+7    | Command+Shift+7   |
| Insert password            | Ctrl+Shift+8    | Command+Shift+8   |
| One-time codes (OTP)       | Ctrl+Shift+L    | Command+Shift+9   |

All other commands are unbound by default. Bind them at `chrome://extensions/shortcuts`, or use
the button on the extension options page, which also lists every command with its current key.

Notes:

- Chrome refuses a manifest with more than 4 suggested keys.
- A command cannot have a suggested key on one system only: Chrome refuses a `suggested_key` with
  neither a key for the current system nor a `default`, and an empty key is invalid too. So the same
  three commands have a key on every system.
- Option+Shift+letter is avoided on macOS because it types dead-key characters.
- No command uses the `global` scope. Chrome limits suggested global keys to Ctrl+Shift+[0-9],
  and autofill acts on the focused page, so OS-wide shortcuts add little. Shortcuts work while a
  browser window is focused.
- Failures are never silent: the toolbar icon shows a "!" badge with a tooltip reason for a few
  seconds, and the reason is logged in the service worker console with the `[KeeWeb Connect]` prefix.
- Where a suggested key conflicts, Chrome leaves it unbound; the options page lists such commands
  as "not set", so bind another key there.
