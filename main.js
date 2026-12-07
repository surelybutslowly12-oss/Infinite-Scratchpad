const { app, BrowserWindow, ipcMain } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 960,
    height: 700,
    opacity: 0.95,
    alwaysOnTop: true,
    autoHideMenuBar: true,
    backgroundColor: '#f5f6f8',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');

  ipcMain.on('set-window-opacity', (event, value) => {
    win.setOpacity(Math.min(1, Math.max(0.15, value)));
  });

  ipcMain.on('toggle-always-on-top', (event, flag) => {
    win.setAlwaysOnTop(flag);
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
