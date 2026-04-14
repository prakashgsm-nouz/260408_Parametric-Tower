# 260408_Parametric Tower

A browser-based, parametric 3D tower generator built using React, Three.js (`@react-three/fiber`), and `leva`. This application allows users to dynamically generate and customize a towering 3D structure by adjusting various parameters directly in the browser. 

### Features
- **Dynamic 3D Generation**: Instantly re-renders the 3D tower based on user input.
- **Parametric Controls**: Configure floor count, floor height, scaling factor, and twist angle.
- **Gradient Coloring**: Procedurally blends a base color to a top color across the height of the tower.
- **Premium User Interface**: Smooth floating panels and dark mode aesthetics.
- **Lighting and Shadows**: Implements contact shadows and environment presets for a polished look.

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
  - `floorCount`: Adjust the number of floors.
  - `floorHeight`: Set the vertical height of each individual floor.
  - `scaleFactor`: Determine how each subsequent floor scales relative to the one below it.
  - `twistAngle`: Rotate each subsequent floor by exactly this angle.
  - `baseColor` / `topColor`: Pick the endpoints for the vertical color gradient.
