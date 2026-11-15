# Embossed Character Hover

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/embossed-character-hover/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the uploaded screen recording using HTML, CSS and vanilla JavaScript.

## Effect
- Dark charcoal inset-style stage
- Word "HOVER" split into independently interactive characters
- Hovering a character scales it to 1.5× and lifts it by 5px
- Layered light and dark text shadows create an embossed / extruded look
- Spring-like cubic-bezier transition
- Keyboard focus support for every letter
- Responsive layout and reduced-motion support

## Run locally
No dependencies or build tools are required.

```bash
python -m http.server 8000
```
Open http://localhost:8000

## Project files
- `index.html` — page and individually focusable characters
- `style.css` — embossed styling, hover transform and shadows
- `script.js` — keyboard interaction helper

## Visible CSS reconstructed from the video
```css
.char {
  display: inline-block;
  transition: transform .3s cubic-bezier(.175, .885, .32, 1.275),
              text-shadow .3s ease;
}
.char:hover {
  transform: scale(1.5) translateY(-5px);
  z-index: 10;
  position: relative;
  color: #333;
  text-shadow:
    -2px -2px 4px rgba(255,255,255,.2),
     3px  3px 6px rgba(0,0,0,.9),
     8px  8px 15px rgba(0,0,0,.6);
}
```

## Extraction note
The recording shows a portion of the original CSS and the rendered effect. This project reconstructs the visible layout and behavior into a complete runnable implementation; it is not a verbatim copy of source code that was not visible in the video.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
