# Gianfranco Vincenzi, portfolio

Personal site in English, Spanish and Italian: [gianfrancogv.github.io](https://gianfrancogv.github.io/). The button on the home page is drawn in code, as an X-ray, and each of its parts lights up with the state it stands for: hover, focus, press, wait and result.

- **Astro** for the page, which is static HTML.
- **Vue 3** for the button, the only interactive part.
- **WebGL2**, written by hand: the brightness of each point is the thickness of the material behind it. It draws only when something changes, and there is a still image for browsers without WebGL.
- **TypeScript** in strict mode, tested with **Vitest**.

It works with a keyboard, respects reduced motion and fits from 320 px up.

## Run it

```bash
npm install
npm run dev
```

`npm run check` looks at the types, `npm test` runs the tests and `npm run build` leaves the site in `dist/`.

Every push to `main` runs all three and publishes the site on GitHub Pages. The public address is set in `astro.config.mjs`.

Fonts: Special Gothic and Martian Mono, both under the [SIL Open Font License](public/fonts/OFL.txt).
