Send me your photos in any format, or link to them by full URL.

Use task lists [ ] for ingredients and a numbered list for the steps.
Clicking step 3 makes it bigger and ticks off steps 1 and 2.

## Vegan and vegetarian

Add `diet: vegan` or `diet: vegetarian` to the frontmatter, and leave it out for
meat and fish. Judge the recipe by its ingredients list, including what it is
served with. If it offers a choice, such as vegetable or chicken stock, go by
the meat-free one. Searching for "vegetarian" finds the vegan recipes too.

```
---
diet: vegan
---
```

## Photos

There are two kinds, and where you put them decides which is which.

**The finished dish** goes in the frontmatter and is shown large under the
title. More than one becomes a carousel, best photo first.

```
---
images:
  - img/bob-ciorba8.webp
---
```

**A step** goes in the text, indented under the step it shows. It appears
small in that spot, and several in a row sit side by side.

```
1. Fry the diced celery, onion and carrots until soft.
   ![Chopped onion](/img/bob-ciorba1.webp)
   ![Sliced carrots](/img/bob-ciorba2.webp)
```

Photos kept in this repo go in `static/img/`. Any full URL works too.
Recipes without a finished photo can skip the frontmatter.

## Sources

List where a recipe came from under `sources:` in the frontmatter, written as a
Chicago 17 bibliography entry. Markdown works, so use `*...*` for italics, and
wrap the whole entry in single quotes.

```
---
sources:
  - 'Lastname, Firstname. "Title of the Article." *Newspaper*, January 5, 2026. https://example.com/article.'
---
```

Leave out anything you don't know rather than guessing.
