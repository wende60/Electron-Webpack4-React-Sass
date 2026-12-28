'use strict';

const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs/promises');
const path = require('path');

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let mainWindow = null;

// Called from the window, see preload.js and src/components/Home/Home.js
ipcMain.handle('save-file', async (event, { defaultPath, fileContent }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, { defaultPath });
  if (canceled || !filePath) {
    return;
  }
  try {
    await fs.writeFile(filePath, fileContent, 'utf8');
  } catch (error) {
    dialog.showErrorBox('ElectronReactSass', error.message);
  }
});

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // and load the app.html of the app.
  mainWindow.loadFile(path.join(__dirname, 'app.html'));

  // Open the DevTools.
  if (process.argv.includes('debug')) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
};

// Quit when all windows are closed.
app.on('window-all-closed', () => {
  // On OS X it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// macOS: reopen the window when the dock icon is clicked
app.on('activate', () => {
  if (app.isReady() && !mainWindow) {
    createWindow();
  }
});

app.whenReady().then(createWindow);
