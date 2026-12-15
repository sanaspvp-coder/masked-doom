# masked-doom — Voiceover Desk

**Voiceover Desk** is a small, dependency-free browser app for organizing voice-over scripts scene by scene.

## What it does

- Create, rename, duplicate, reorder, and remove scenes.
- See a live total word count for dialogue across all scenes.
- Record a speaker and optional voice direction for each scene.
- Write dialogue or narration.
- Automatically save drafts in the current browser.
- Export a formatted plain-text script with scene and speaker labels.
- Export dialogue-only text without scene headings, speaker names, or voice-direction labels.
- Export and restore a JSON backup.

## Try it

Open [Voiceover Desk](https://sanaspvp-coder.github.io/masked-doom/) after GitHub Pages has been enabled for this repository.

To run locally, download or clone the repository and open `index.html` in a modern browser. No build tools, server, account, or third-party dependencies are required.

### Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then select **Save**.
4. Wait for GitHub Pages to finish publishing. The public app URL is `https://sanaspvp-coder.github.io/masked-doom/`.

GitHub Pages must be enabled by a repository administrator before the public app URL will work.

## Privacy and backups

Your script is stored in browser local storage on the device where you use the app. It is not uploaded to a server by this application. Clearing browser site data can erase drafts, so use **Backup JSON** regularly and keep important exports somewhere safe. Imported JSON replaces the scenes currently shown in the editor.

## Development

- `index.html` — application structure
- `styles.css` — responsive styling
- `app.js` — scene editor, local saving, import and export
- `CONTRIBUTING.md` — contribution guide
- `SECURITY.md` — security reporting guidance

A GitHub Actions workflow checks JavaScript syntax on pushes and pull requests to `main`.

## Contributing

Bug reports and thoughtful contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first. When reporting an issue, do not include private scripts or personal information.

## License

This project is released under the [MIT License](LICENSE).
