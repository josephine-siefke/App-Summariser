const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  summarise: (text) => ipcRenderer.invoke("summarise", text)
});
