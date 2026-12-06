# Miller's Law

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 4 · https://lawsofux.com · Original research: George A. Miller, "The Magical Number Seven, Plus or Minus Two" (Psychological Review, 1956)

## The rule

People can hold only a few items in working memory at once, so group information into meaningful chunks.

## Why it works

Short-term memory is limited, but Miller noticed that what it holds is **chunks**, not raw bits. A chunk is a meaningful unit: seven words can be remembered about as easily as seven letters. Later research showed the real capacity is often smaller than seven, and that it varies with the person, their familiarity with the content, and the situation. When content is grouped into clear, related chunks with visible hierarchy, people can scan it, find what's relevant, and remember it.

## Use it when

- Displaying long numbers or codes: phone numbers, card numbers, IBANs, one-time codes, order IDs
- Laying out text-heavy pages, dashboards, news feeds, or product listings
- Designing forms with many fields
- Organizing filters, settings, or large menus

## How to apply

- [ ] Format long strings into groups. For example, `(440) 867-5309` rather than `4408675309`, and a card number as `4242 4242 4242 4242`. Format input fields as the user types.
- [ ] Break walls of text up with:
  - headings and subheadings
  - short paragraphs
  - lists
  - highlighted key terms
  - a line length of about 50–75 characters
- [ ] Group related items visually, with proximity, whitespace, dividers, or cards, so each group reads as one unit. Examples: product image + name + price; billing fields vs. shipping fields.
- [ ] Group filters and settings into labeled sections.
- [ ] Use clear hierarchy (size, weight, position) so people can scan from chunk to chunk.

## Watch out

- **"7 ± 2" is not a design rule.** Don't use it to cap navigation at seven links, or lists at seven items. Visible menus don't need memorizing; people recognize what they see. A long menu that is well grouped is fine.
- Memory capacity varies between people and contexts. Design for low capacity (stress, distraction, unfamiliar content), not for the average.
- Chunking is about *organization*, not hiding content.

## Review questions

- Are long numbers and codes shown and entered in groups?
- Is there any wall of text that needs headings, lists, or shorter lines?
- Do related items read as one group, and unrelated ones as separate groups?
- Is anyone limiting items to "seven" without another reason?

## Example

**Before:** The settings page is one scrolling list of 34 toggles in no particular order.
**After:** The same 34 toggles sit in 5 labeled sections (Account, Notifications, Privacy, Appearance, Advanced), with a short description under each heading.

## Related laws

- [Hick's Law](03-hicks-law.md): grouping reduces the effective number of choices
- [Von Restorff Effect](08-von-restorff-effect.md): one distinct item inside a chunk stands out
- [Aesthetic–Usability Effect](07-aesthetic-usability-effect.md): clear structure also looks better and builds trust
