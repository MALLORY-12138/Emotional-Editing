const { app, BrowserWindow, Menu } = require("electron");
const path = require("node:path");

function openEditor() {
  const window = new BrowserWindow({
    width: 1480, height: 940, minWidth: 1020, minHeight: 700,
    backgroundColor: "#f3f3f7", show: false,
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", event => event.preventDefault());
  window.once("ready-to-show", () => window.show());
  const rendererUrl = process.env.ELECTRON_RENDERER_URL;
  if (rendererUrl) return window.loadURL(rendererUrl);
  return window.loadFile(path.join(__dirname, "../web/dist/index.html"));
}
app.setName("Emotional editing");
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  openEditor();
  app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) openEditor(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
