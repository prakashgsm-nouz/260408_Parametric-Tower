# 260408_Parametric Tower

A browser-based, parametric 3D tower generator built using React, Three.js (`@react-three/fiber`), and `leva`. This application allows users to dynamically generate and customize a towering 3D structure by adjusting various parameters directly in the browser. 

### Features
- **Dynamic 3D Generation**: Instantly re-renders the 3D tower based on user input.
- **Parametric Engine & Morphology**: Configure floor count, slab thickness, and dynamic structural morphing using mathematical easing (Ease-In, Ease-Out, etc).
- **Facade Panelisation**: Dynamically weaves a transparent glass envelope constrained by parametrically generated architectural mullion framing (with fully customizable tube thickness & extruded depth).
- **Gradient Coloring**: Procedurally blends a base color to a top color across the height of the floor slabs.
- **Immersive UI**: Grouped side-panel controls built with Leva alongside high-end material rendering and contact shadows.

### Getting Started

1. Clone the repository and navigate into the project directory.
2. Install the necessary dependencies using npm:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local host URL in your modern web browser.

### Controls

- **Left Click + Drag**: Rotate the camera around the tower.
- **Right Click + Drag**: Pan the camera.
- **Scroll Wheel**: Zoom in and out.
- **Leva Panel (Top Right)**:
  - **Base Configuration**: Adjust Floor Count, Floor Height, Slab Thickness, and Edge Count (triangular, square, or circular base shapes).
  - **Facade Panelisation**: Control U/V grid density for glass subdivisions and structural mullion profile dimensions.
  - **Transform (Twist & Scale)**: Dictate the rotation and structural size mapped non-linearly across the tower via easing drop-downs.
  - **Aesthetics**: Colorize the glass frames, building floors, and mullion accents visually seamlessly.

### Deployment & Live Demo

**Live Demo**: [Parametric Tower Viewer](https://prakashgsm-nouz.github.io/260408_Parametric-Tower/)

To build the static assets locally and automatically push them cleanly to GitHub Pages relative to your repository:
```bash
npm run deploy
```
*(This native `gh-pages` module runs `vite build --base=./` to safely compile and move artifacts out of your active environment tracking into the `gh-pages` branch).*
