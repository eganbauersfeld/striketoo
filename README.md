# StrikeToo

A free, 3D-printable racket gauntlet for adapted PE. A contoured PLA plate sits along the forearm, the racket handle lies along the plate, and two industrial Velcro straps hold the arm and the handle. No grip strength needed.

Designed by Team BEARGE at CU Boulder (GEEN 2400, Spring 2026) with Sarah Brockberg, an adapted PE teacher in Colorado Springs.

**Website:** https://eganbauersfeld.com/striketoo/
**Build it yourself:** https://eganbauersfeld.com/striketoo/build.html

## Files

| File | What it is |
| --- | --- |
| [`assets/stl/StrikeTooClosed.STL`](assets/stl/StrikeTooClosed.STL) | The arm plate. Required. |
| [`assets/stl/GripAttachmentV2.STL`](assets/stl/GripAttachmentV2.STL) | Grip attachment for students who can open their hand but can't squeeze. Optional. |
| [`assets/docs/StrikeToo-Build-Guide.pdf`](assets/docs/StrikeToo-Build-Guide.pdf) | Printable build guide, 14 pages, letter size. |

## Print settings

PLA, flat side down, no supports, 0.2 mm layers, 20 to 25% infill, 3 walls, 50 to 60 mm/s, 5 mm brim. About 45 to 70 minutes.

## Materials

- About 80 g of PLA
- Two straps of 1 inch industrial Velcro, about 1 m total
- 3 mm adhesive-backed neoprene, cut into 1 inch squares with rounded corners, stuck inside the plate in a grid with small gaps. **The liner is untested.** It's there because the plate slides on the arm.

## The website

This repo is also the website. It's plain HTML and CSS, published with GitHub Pages and shown at eganbauersfeld.com/striketoo through a rewrite on the main site.

- `index.html` home, `build.html` Build It Yourself, `guide.html` digital guide
- `client.html`, `prototypes.html`, `team.html` background
- `print.html` and `booklet.html` forward to the new pages
- The PDF is `guide.html` printed to letter-size PDF from Chrome (no margins, no headers or footers)

## License

The design files, guides, photos and site content are shared under [Creative Commons Attribution 4.0 (CC BY 4.0)](LICENSE). You can use, change, print, share and sell StrikeToo, as long as you credit Team BEARGE.

StrikeToo is a classroom aid, not a medical device. Supervise use, check the fit every session, and ask the student's PT or OT if you're unsure it suits them.
