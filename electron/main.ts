import path from "path";
import { app, BrowserWindow, ipcMain } from "electron";
import { autoUpdater } from "electron-updater";

let mainWindow: BrowserWindow | null = null;

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (process.env.PORT) {
    await mainWindow.loadURL(`http://localhost:${process.env.PORT}`);
  } else {
    await mainWindow.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }

  // Checa atualizações automaticamente
  autoUpdater.checkForUpdatesAndNotify();
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});

// Exemplo simples de canais ipc para atualizações (opcional)
ipcMain.on("check-for-updates", async () => {
  autoUpdater.checkForUpdatesAndNotify();
});

// Eventos do autoUpdater para log (pode ser exposto ao renderer via IPC)
autoUpdater.on("update-available", () => {
  console.log("Update available");
});
autoUpdater.on("update-downloaded", () => {
  console.log("Update downloaded");
});
