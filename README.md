# Mohamed Sifi, portfolio

A one-page personal site in black and deep blue, in this order: intro with a round portrait, about, skills, projects, cybersecurity, contact.

It is plain HTML, CSS and JavaScript with no build step. Motion is done with GSAP (ScrollTrigger, SplitText, ScrambleText and Flip) and Lenis smooth scrolling, both saved in `assets/vendor/` so the site works offline. The moving background behind the hero and contact sections is a small WebGL shader in `js/bg.js`. Open `index.html` through any static server, for example:

```
python3 -m http.server 8000
```

## Editing

- `js/profile.js` holds my name, photo and links. Empty fields show a dashed "to add" placeholder on the page until they are filled: TikTok, YouTube, and the list of cybersecurity topics I'm learning now (`learning`).
- `js/projects.js` holds the 24 projects. The stack counts and the security section are worked out from it.
- `assets/photo.jpg` is the portrait in the hero, a square crop that the page shows in a circle.

- `assets/shots/<project-id>.webp` are real screens of each project, taken from the app running locally with its demo data (960x600). To add or replace one, drop the file there and add the id to `SHOTS` in `js/app.js`. Mizan (a Flutter app) has none yet, so its card shows a drawn cover. Wasla and Sayara were shot against a small stand-in API that serves their own seed data, because MongoDB could not run where the shots were taken.

## Notes

- Project code lives in private repositories, so each project offers "Ask for the code" by email instead of a link.
- Every animation, the smooth scrolling and the moving background are switched off when the visitor's system asks for reduced motion.
- Projects can be filtered by field, by web or mobile and by search; the grid rearranges with GSAP Flip. With no filter, the first 9 projects show (6 on phones) and a button shows all 24.
- The protections in the cybersecurity section open one at a time, so the section stays short.
- A project can be linked directly with its id, for example `#tawla`.
