'use strict';

const { contextBridge, ipcRenderer } = require('electron');

// The window has no access to node or electron.
// Everything it may use is explicitly provided here as window.electronApi
contextBridge.exposeInMainWorld('electronApi', {
  saveFile: data => ipcRenderer.invoke('save-file', data)
});
