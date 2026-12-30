const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('surf', {
  log: (...a) => ipcRenderer.send('log', ...a),
  status: (s) => ipcRenderer.send('status', s),
  trace: (rows) => ipcRenderer.send('trace', rows),
  gameFrames: (wcId) => ipcRenderer.invoke('game-frames', wcId),
  gameEval: (wcId, match, code) => ipcRenderer.invoke('game-eval', { wcId, match, code }),
});

// "Report a Bug" (electron-report.cjs): the call to publik and the menu items go through the main process.
contextBridge.exposeInMainWorld('publikReportBridge', {
  info: ipcRenderer.sendSync('publik-report:info'),
  send: (report) => ipcRenderer.invoke('publik-report:send', report),
  keep: (draft) => ipcRenderer.send('publik-report:draft', draft),
  onOpen: (open) => { ipcRenderer.on('publik-report:open', () => open()); ipcRenderer.send('publik-report:ready'); },
});
contextBridge.exposeInMainWorld('surfSettings', { get: () => ipcRenderer.sendSync('settings:get'), set: (s) => ipcRenderer.send('settings:set', s) });
contextBridge.exposeInMainWorld('surfStep', { get: () => ipcRenderer.invoke('feedback-step:get'), set: () => ipcRenderer.invoke('feedback-step:set') });
// The person used the game (a click or a key in it): the top right button must leave the game.
contextBridge.exposeInMainWorld('surfGame', { onPlayed: (cb) => ipcRenderer.on('game-played', () => cb()) });
