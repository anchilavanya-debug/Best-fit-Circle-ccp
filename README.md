

# ◉ CircleLab — Interactive Best-Fit Circle

> **Pick the points. Fit the curve. See the geometry come together.**

CircleLab is a small interactive graphics project that turns a collection of selected points into a visual best-fit circle. It provides a 20 × 20 point grid where users can choose data points, calculate a circle that represents them, and reset the workspace for another experiment.

🌐 **Live application:** https://anchilavanya-debug.github.io/Best-fit-Circle-ccp/  
💻 **Source repository:** https://github.com/anchilavanya-debug/Best-fit-Circle-ccp

---

## ✨ What can you do with CircleLab?

- **Explore a 20 × 20 grid:** Start with 400 points in their unselected state.
- **Build your own dataset:** Click individual points to select them; selected points turn blue.
- **Undo a selection:** Click a blue point again to return it to gray.
- **Fit a circle:** Use the **Fit Circle (G)** button or press `G` to calculate and display the best-fit circle for the selected points.
- **Start fresh:** Use **Clear (C)** or press `C` to remove the selection and fitted circle.
- **Inspect the result:** View the selected-point count, circle centre, and radius in the result summary.

## 🕹️ Quick start

1. Open the [CircleLab live application](https://anchilavanya-debug.github.io/Best-fit-Circle-ccp/).
2. Click several points on the grid. Choose points that roughly trace a circular shape for an easy first experiment.
3. Check that the selected points change from gray to blue.
4. Select **Fit Circle (G)** or press `G`.
5. Observe the fitted circle and the displayed centre and radius.
6. Select **Clear (C)** or press `C` to reset the grid and try a different set of points.

**Tip:** For a meaningful circle fit, select at least three points that are not all on the same straight line. A spread of points around a circular shape usually makes the result easier to interpret.

## 🧭 How the interaction works

| User action | Application response |
| --- | --- |
| Click an unselected grid point | The point becomes blue and is added to the selection |
| Click a selected grid point | The point returns to gray and is removed from the selection |
| Press `G` / click **Fit Circle** | Calculates and displays the best-fit circle |
| Press `C` / click **Clear** | Clears the selected points and removes the fitted result |

## 🧮 The idea behind circle fitting

Each selected point contributes to the shape that the application is trying to represent. The fitting step calculates a circle that best represents the selected set of points, rather than requiring the user to draw a perfect circle manually. The result is visualized over the same grid so that the selected data and fitted circle can be compared directly.

The project presents the result as a **least-squares circle fit**. In a least-squares approach, the fitting process seeks parameters that reduce the overall fitting error across the selected data points.

## 🗂️ Project structure

```text
Best-fit-Circle-ccp/
├── index.html    # Page structure and application controls
├── style.css     # Layout, colors, and visual styling
├── script.js     # Grid interaction and circle-fitting behavior
└── README.md     # Project documentation
```

## 🧰 Built with

- **HTML** — structures the application interface.
- **CSS** — styles the grid, controls, and result information.
- **JavaScript** — manages point selection, keyboard shortcuts, and circle-fitting interaction.
- **GitHub Pages** — hosts the browser-based application.

## 🌱 Ideas for future improvements

- Add a best-fit ellipse mode.
- Let users export the selected points and fitted-circle measurements.
- Add sample datasets for quick experiments.
- Show a visual indication when too few points are selected for a reliable fit.

## 📌 Assessment note

This repository contains the **browser-based implementation** built with HTML, CSS, and JavaScript. If an assessment requires the solution to be written in **C++**, this web version should be treated as an interactive demonstration, not as a substitute for the required C++ source-code submission. Include the C++ implementation separately if C++ is mandatory.

---

Made as a hands-on exploration of interactive graphics and geometric fitting.


