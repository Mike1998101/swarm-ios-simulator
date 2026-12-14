const { contextBridge, ipcRenderer } = require('electron');
// Same name the phone app uses, so the game code does not need to change.
contextBridge.exposeInMainWorld('Android', {
  openExternal: (u) => ipcRenderer.send('open-external', String(u)),
  showInterstitial: () => ipcRenderer.send('ad'),
  showRewarded: () => ipcRenderer.send('rewarded'),
  iapAvailable: () => false,
  buyRemoveAds: () => {},
  restorePurchases: () => {}
});
