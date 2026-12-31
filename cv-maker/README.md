# Arabex CV Maker

Static page, no build step and no server. Everything a person types stays in their browser (localStorage).

- `data.js`: job lines (English, Arabic, Malayalam), fixed choices and the English to Arabic word list. Edit wording here.
- `layout.js`: the four CV designs. One drawing list feeds both the preview and the PDF.
- `app.js`, `style.css`: the form.
- `fonts/`: cut-down IBM Plex Sans Arabic (renamed CV Sans), Amiri (CV Serif) and Anek Malayalam, all under the OFL licence.
- `lib/`: pdf-lib, @pdf-lib/fontkit and bidi-js, all MIT. The first two load only when someone downloads a PDF.

`share.png` is the picture shown when the link is shared. The page is unlisted: keep the `noindex` tag, and do not link to it from other pages or the sitemap.
