# Von Restorff Effect

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 8 · https://lawsofux.com · Original research: Hedwig von Restorff, "Über die Wirkung von Bereichsbildungen im Spurenfeld" (Psychologische Forschung, 1933)
>
> Note: the uploaded chapter 8 file was a duplicate of chapter 7. This file is written from public sources (lawsofux.com and the original research) and is credited the same way.

## The rule

When several similar things are shown together, the one that differs is the one people notice and remember.

## Why it works

Von Restorff found that an item standing out from its group, by color, shape, or size, is recalled far better than the others. This is also called the **isolation effect**. Our visual attention is drawn to contrast, and memory favors whatever was distinctive. The effect works only if the item is *the* exception. Once many things are highlighted, none of them stand out.

## Use it when

- Making the primary call to action obvious among secondary actions
- Highlighting a recommended plan, a new feature, or a key number on a dashboard
- Drawing attention to critical information: errors, warnings, unsaved changes
- Making one item in a list easy to find (the current item, a selected filter)

## How to apply

- [ ] Give **one** element per view the strongest contrast. For example, one filled primary button, with secondary actions outlined or text-only.
- [ ] Create contrast with more than color: also use size, weight, shape, position, whitespace, or an icon or label ("Recommended"). This helps color-blind users and survives grayscale.
- [ ] Highlight the recommended option in pricing or choice lists, with a different border, a badge, or elevation.
- [ ] Reserve semantic colors (red, amber, green) for their meaning, so an error always stands out.
- [ ] Use motion sparingly, if at all, and respect `prefers-reduced-motion`.

## Watch out

- **If everything is emphasized, nothing is.** Count the highlights on each screen.
- Don't rely on color alone. People with color-vision deficiencies or using screen readers can miss the difference. Add text or an icon, and use ARIA where meaning changes.
- Flashing or moving highlights distract and can harm people with vestibular or seizure sensitivity. Never exceed 3 flashes per second.
- Ads, banners, and other elements that look different are often ignored ("banner blindness"), so too much contrast in the wrong style can backfire.
- Making the option *you* want stand out, against the user's interest, is a dark pattern. See [the ethics guide](../guides/ethics.md).

## Review questions

- Is there exactly one most-prominent action per view?
- Is the emphasis built from more than color?
- Are errors and warnings visually distinct from everything else?
- How many elements compete for "most important"? Fewer than three?
- Does any highlight serve the business at the user's expense?

## Example

**Before:** A toolbar has 6 equally bright, filled buttons: Save, Share, Export, Duplicate, Archive, Delete.
**After:** "Save" is the only filled primary button. Share and Export are outlined, Duplicate and Archive move into a "More" menu, and Delete sits in that menu in red with a confirmation step.

## Related laws

- [Hick's Law](03-hicks-law.md): a clear standout shortens decision time
- [Miller's Law](04-millers-law.md): distinctive items act as anchors within chunks
- [Fitts's Law](02-fitts-law.md): a prominent target is found faster, then hit faster
