# Interactive Best-Fit Circle — Browser Demo

## Live Project

After publishing this folder with GitHub Pages, add the deployed URL here.

## Project Overview

This browser-based visualization demonstrates the best-fit circle task using a 20 by 20 grid. Users select grid points, calculate a circle that best represents the selected points, and reset the grid.

## Assessment Features Demonstrated

- A 20 by 20 grid containing 400 points.
- All points begin in gray.
- Clicking a grid point toggles it between gray and blue.
- Pressing G calculates and displays the best-fit circle.
- Pressing C clears the selected points and removes the fitted circle.

## How to Use

1. Open the web application.
2. Select points by clicking them. Selected points turn blue.
3. Click a selected point again to return it to gray.
4. Select at least three points, preferably distributed around a circular shape.
5. Press G or select the Fit circle button.
6. The best-fit circle, its centre, and its radius are displayed.
7. Press C or select Clear to restore all 400 points to gray.

## Fitting Method

The browser demo uses an algebraic least-squares estimate as the initial circle and then applies Gauss-Newton refinement to reduce geometric radial error. The 3 by 3 linear systems are solved with Gaussian elimination and partial pivoting.

## Technology

- HTML5
- CSS3
- JavaScript
- HTML Canvas

## Run Locally

Download or clone the repository and open `index.html` in a modern web browser. No package installation or backend server is required.

## Publish with GitHub Pages

1. Upload `index.html`, `style.css`, and `script.js` to the root of a GitHub repository.
2. Open the repository's Settings page.
3. Select Pages from the left sidebar.
4. Under Build and deployment, choose Deploy from a branch.
5. Select the `main` branch and the `/(root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages section.

## Important Language Note

This folder is a browser implementation written in JavaScript so it can run as a static website on GitHub Pages. It is a companion demonstration of the same interaction and fitting workflow; it is not the native C++ implementation. If the assessment requires the submitted solution itself to be C++, submit the C++ source project separately and use this web version only as an optional visual demo.

## Project Structure

```text
best-fit-circle-browser-demo/
  index.html
  style.css
  script.js
  README.md
```
