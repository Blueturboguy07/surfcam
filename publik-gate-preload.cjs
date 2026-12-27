// publik-gate-preload.cjs — the one bridge of the publik gate window (publik-gate): a button
// press reaches the main process. Nothing else is exposed to the page.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("publikGate", {
  press: (action) => ipcRenderer.send("publik-gate:press", String(action)),
});

// The bridge of "Report a Bug" (electron-report.cjs): a sandboxed preload cannot load a file of its own.
const reportInfo = ipcRenderer.sendSync("publik-report:info");
contextBridge.exposeInMainWorld("publikReportBridge", {
  info: reportInfo,
  send: (report) => ipcRenderer.invoke("publik-report:send", report),
  keep: (draft) => ipcRenderer.send("publik-report:draft", draft),
  onOpen: (open) => { ipcRenderer.on("publik-report:open", () => open()); ipcRenderer.send("publik-report:ready"); },
});
