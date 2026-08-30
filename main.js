// Startet das Fenster für die Desktop-Version (Windows + Linux).
// Das eigentliche Spiel liegt in src/ und ist ganz normales HTML/JavaScript.
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    backgroundColor: '#1d2b1f',
    autoHideMenuBar: true,
    title: 'Dino Evolution',
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
