# Recipes

Hugo site. Recipes are in `markdown/`; preview with `hugo server`, publish with `./deploy`.

## Photos

Victor drops original photos in `img-inbox/` (gitignored) and Claude does the rest.
When asked to add a picture:

1. Look at everything in `img-inbox/` outside `done/`. Work out the recipe from the
   folder name, any `description.txt` and the photo itself. Ask if it is unclear.
2. Make a web copy with the recipe's next free number, counting existing
   `img.vjbe.net` photos too:
   `magick original.jpg -auto-orient -resize '1600x1600>' -strip -quality 80 static/img/<recipe>N.webp`
3. Decide what it shows. The finished dish: add `img/<recipe>N.webp` to `images:` in
   the frontmatter. A step in the process: add `![what it shows](/img/<recipe>N.webp)`
   indented under that step. See `CONTRIBUTING.md`.
4. Build, and check that the photo shows up on the page.
5. Move the original, with its description, to `img-inbox/done/<recipe>/`.

Never commit originals: they are large and their metadata can include location.
