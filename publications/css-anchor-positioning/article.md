# How to Position Popovers Without JavaScript Using CSS Anchor Positioning

Positioning a tooltip above a trigger usually takes a measurement loop (`getBoundingClientRect()`, scroll listeners, and collision math). Native CSS Anchor Positioning moves both tethering and boundary collision flipping into CSS.

---

## Step 1: Tether the Tooltip to an Anchor

Give the trigger an `anchor-name` and attach the tooltip with `position-anchor` and `position-area: top`:

```css
.pin {
  anchor-name: --pin;
}

.tooltip {
  position: absolute;
  position-anchor: --pin;
  position-area: top;
  margin: 8px;
}
```

When the trigger nears the top edge of its container, the tooltip clips because it has no fallback placement yet:

![Basic anchor clipping at the top boundary](./media/recordings/01-auto-flip/anchored.gif)

[Try Step 1 live in Codeframe →](https://iamspruce.github.io/codeframe/?gh=iamspruce/spruce-publications/publications/css-anchor-positioning/demos/01-auto-flip&step=anchored&theme=light)

---

## Step 2: Flip Automatically on Collision

Add `position-try-fallbacks: flip-block, flip-inline;` so the browser flips the tooltip to the opposite axis whenever its preferred track overflows the containing block:

```css
.tooltip {
  position: absolute;
  position-anchor: --pin;
  position-area: top;
  position-try-fallbacks: flip-block, flip-inline;
  margin: 8px;
}
```

![Tooltip flipping automatically at top and bottom boundaries](./media/recordings/01-auto-flip/auto-flip.gif)

![Step 2 split code and preview](./media/screenshots/01-auto-flip/auto-flip.png)

[Try Step 2 live in Codeframe →](https://iamspruce.github.io/codeframe/?gh=iamspruce/spruce-publications/publications/css-anchor-positioning/demos/01-auto-flip&step=auto-flip&theme=light)
