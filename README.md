# JSON Formatter & Validator

A premium developer utility tool built with React and Vite. It allows you to paste, format (beautify/minify), validate, and visualize JSON in a structured tree format. It also includes local storage-based file management, and search/expand/collapse controls.

---

## 🚀 Step-by-Step Installation & Setup (for VS Code)

Follow these simple steps to set up and run the project locally in VS Code:

### 1. Open the Project in VS Code
1. Open **Visual Studio Code**.
2. Go to **File -> Open Folder...**
3. Select this folder (`JSON`).

### 2. Install Project Dependencies
Open the VS Code terminal (press ``Ctrl + ` `` or go to **Terminal -> New Terminal**) and run:
```bash
npm install
```
*This command will read the `package.json` file and automatically download/install React, React Router, Zustand, React Icons, and Vite.*

### 3. Run the Development Server
Once the installation completes, start the local development server by running:
```bash
npm run dev
```

### 4. Open the Web Application
Open your browser and navigate to the local address displayed in the terminal:
```
http://localhost:5173
```

---

## 🛠️ Project Structure

- **`index.html`** - Web page template with Google fonts.
- **`vite.config.js`** - Vite configuration equipped with the React plugin.
- **`package.json`** - Lists scripts, development tools, and libraries.
- **`src/main.jsx`** - Entry file that mounts the App component inside the Router.
- **`src/App.jsx`** - Defines overall app layout, routing, and notifications.
- **`src/index.css`** - Custom dark theme stylesheet featuring glassmorphism and modern colors.
- **`src/lib/jsonUtils.js`** - Code utilities for beautifying, minifying, downloading, copying, and validating JSON with detailed error lines.
- **`src/store/useJsonStore.js`** - State manager utilizing Zustand to sync the editor text, syntax validation, saved history, and custom toasts.
- **`src/components/`**
  - `Navbar.jsx` - Top navigation bar for the Dashboard, Editor, and History pages.
  - `JsonEditor.jsx` - Core editor component with helper action buttons.
  - `JsonTreeViewer.jsx` - Recursive node viewer that lists the JSON hierarchy with expandable elements and a key search filter.
  - `Toast.jsx` - Overlay alert popup for validation checks and actions.
- **`src/pages/`**
  - `Dashboard.jsx` - Welcome portal showcasing project features, metrics, and actions.
  - `Editor.jsx` - Workspace containing both the JSON editor and the visualizer side-by-side.
  - `History.jsx` - Archive of files saved in `localStorage` with preview cards and actions.
