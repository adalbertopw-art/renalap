```javascript
const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({ width: 1200, height: 800 });
  win.loadURL("http://localhost:8000"); // o ruta a build de React
}

app.whenReady().then(() => {
  require("child_process").spawn("uvicorn", ["main:app", "--reload"], { shell:true });
  createWindow();
});
```