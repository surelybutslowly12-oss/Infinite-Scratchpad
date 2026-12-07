const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 960,
    height: 700,
    frame: false,
    opacity: 0.95,
    alwaysOnTop: true,
    hasShadow: true,
    backgroundColor: '#f5f6f8',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  win.loadFile('index.html');

  ipcMain.on('set-window-opacity', (event, value) => {
    const clamped = Math.min(1, Math.max(0.1, Number(value)));
    win.setOpacity(clamped);
  });

  ipcMain.on('toggle-always-on-top', (event, flag) => {
    win.setAlwaysOnTop(Boolean(flag));
  });

  ipcMain.on('window-control', (event, action) => {
    if (action === 'minimize') win.minimize();
    else if (action === 'maximize') {
      win.isMaximized() ? win.unmaximize() : win.maximize();
    } else if (action === 'close') win.close();
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
