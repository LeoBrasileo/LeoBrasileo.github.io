---
title: "Example post"
subtitle: "Template with math, an image and a widget"
---

<!--
To publish: copy to _posts/YYYY-MM-DD-slug.md. Drafts never reach the live site.
Preview drafts with: bundle exec jekyll serve --drafts

All posts share the /blog/ page, so start element ids with the post's slug, wrap
scripts in a function, and use absolute paths for images (/blog/slug/image.png).
-->

Math always uses double dollars. Inside a sentence it is inline, like
$$f(x) = \sin(\omega x)$$, and in its own paragraph it is a display equation:

$$
\int_{0}^{\pi} \sin(x)\,dx = 2
$$

## An image

<figure>
  <img src="/leonel.jpg" alt="Portrait of Leonel" style="width: 200px">
  <figcaption>Put images in blog/slug/ and link them from the root.</figcaption>
</figure>

## A widget

Any HTML and JavaScript works inside a post. Drag the slider to change $$\omega$$:

<div class="widget" id="example-wave">
  <label>ω = <output>2.0</output>
    <input type="range" min="0.5" max="8" step="0.1" value="2" style="width: 100%">
  </label>
  <svg viewBox="0 0 600 160" width="100%" role="img" aria-label="Plot of sin(ωx)">
    <line x1="0" y1="80" x2="600" y2="80" stroke="#ccc"/>
    <path fill="none" stroke="#c0392b" stroke-width="2"/>
  </svg>
</div>
<script>
(function () {
  const root = document.getElementById('example-wave');
  const input = root.querySelector('input');
  function draw() {
    const w = Number(input.value);
    let d = '';
    for (let px = 0; px <= 600; px += 2) {
      const y = 80 - 65 * Math.sin(w * px / 600 * 2 * Math.PI);
      d += (px ? 'L' : 'M') + px + ' ' + y.toFixed(1);
    }
    root.querySelector('path').setAttribute('d', d);
    root.querySelector('output').textContent = w.toFixed(1);
  }
  input.addEventListener('input', draw);
  draw();
})();
</script>

## Code

```c
for (size_t i = 0; i < n; i++) y[i] += a * x[i];
```
