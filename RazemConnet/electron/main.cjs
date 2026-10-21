const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // La consola solo se abre en desarrollo, no en la app instalada
  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools();
  }

  const indexPath = app.isPackaged
    ? path.join(process.resourcesPath, 'app', 'dist', 'index.html')
    : path.join(__dirname, '../dist/index.html');

  mainWindow.loadFile(indexPath).catch((err) => {
    console.error('Error al cargar:', err);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});