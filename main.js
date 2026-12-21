const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

const SINTA_URL = "https://sinta-evaluator-wykjnm-preview.freebuff.site";

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL(SINTA_URL);

  // Buka tautan eksternal di browser default
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith(SINTA_URL)) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "allow" };
  });

  const menu = Menu.buildFromTemplate([
    {
      label: "File",
      submenu: [{ role: "quit" }],
    },
    {
      label: "Navigasi",
      submenu: [
        {
          label: "Muat ulang",
          click: () => mainWindow.reload(),
        },
        {
          label: "Beranda",
          click: () => mainWindow.loadURL(SINTA_URL),
        },
      ],
    },
    {
      label: "Help",
      submenu: [
        {
          label: "About",
          click: () => {
            const { dialog } = require("electron");
            dialog.showMessageBox(mainWindow, {
              type: "info",
              title: "About",
              message: "SINTARuang Desktop v1.0.3",
            });
          },
        },
      ],
    },
  ]);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
