# Mohamed Sifi, portfolio

A one-page personal site: who I am, my 24 full-stack projects grouped by field, the tools I build with, what I'm learning in cybersecurity, my content and how to reach me.

It is plain HTML, CSS and JavaScript with no build step. Motion is done with GSAP (ScrollTrigger, SplitText, ScrambleText and Flip) and Lenis smooth scrolling, both saved in `assets/vendor/` so the site works offline. The moving background behind the hero and contact sections is a small WebGL shader in `js/bg.js`. Open `index.html` through any static server, for example:

```
python3 -m http.server 8000
```

## Editing

- `js/profile.js` holds my name, photo and links. Empty fields show a dashed "to add" placeholder on the page until they are filled: the GitHub profile link, TikTok, YouTube, and the list of cybersecurity topics I'm learning now (`learning`).
- `js/projects.js` holds the 24 projects. The stack counts and the security section are worked out from it.
- `assets/photo.jpg` is the portrait in the hero.

## Notes

- Project code lives in private repositories, so each project offers "Ask for the code" by email instead of a link.
- Every animation, the smooth scrolling and the moving background are switched off when the visitor's system asks for reduced motion.
- Projects can be filtered by field, by web or mobile and by search; the grid rearranges with GSAP Flip.
- A project can be linked directly with its id, for example `#tawla`.
