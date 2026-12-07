const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 960,
    height: 700,
    frame: false,              // 拿掉 Windows 實心邊框，讓整張視窗同步變透明
    opacity: 0.95,             // 預設整體透明度
    alwaysOnTop: true,         // 預設釘選在最上層
    hasShadow: true,
    backgroundColor: '#f5f6f8',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: true,   // 直接打通網頁與 Windows 視窗控制，不需 preload.js
      contextIsolation: false
    }
  });

  win.loadFile('index.html');

  // Windows 原生整窗透明度 (0.05 ~ 1.0)，包含邊框、按鈕、便條全部一起變透明
  ipcMain.on('set-window-opacity', (event, value) => {
    const clamped = Math.min(1.0, Math.max(0.05, Number(value)));
    win.setOpacity(clamped);
  });

  ipcMain.on('toggle-always-on-top', (event, flag) => {
    win.setAlwaysOnTop(Boolean(flag));
  });

  // 最小化、最大化、關閉視窗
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
