// AI Online game shell for Windows and Mac: shows the same game page as the phone app inside a window.
const { app, BrowserWindow, protocol, net, shell, ipcMain, session, Menu } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const WWW = path.join(__dirname, 'www');
const API = 'https://connect-mike.aionline.org.uk';

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]);

if (!app.requestSingleInstanceLock()) { app.quit(); }
let win = null;
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

function runInPage(code) { if (win && !win.isDestroyed()) win.webContents.executeJavaScript(code).catch(() => {}); }

ipcMain.on('open-external', (e, url) => {
  try { const u = new URL(String(url)); if (u.protocol === 'https:') shell.openExternal(u.toString()); } catch (err) {}
});
// No ads on desktop: tell the game the ad is already finished so it carries on.
ipcMain.on('ad', () => setTimeout(() => runInPage('window.AdMobBridge&&window.AdMobBridge.notifyNativeAdClosed&&window.AdMobBridge.notifyNativeAdClosed();window.SBAdDone&&window.SBAdDone()'), 200));
ipcMain.on('rewarded', () => setTimeout(() => runInPage('window.SBRewardDone&&window.SBRewardDone(false)'), 200));

function createWindow() {
  win = new BrowserWindow({
    width: 1000, height: 640, minWidth: 360, minHeight: 560, backgroundColor: '#0e3b2e',
    title: app.getName(), autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  win.webContents.setWindowOpenHandler(({ url }) => { try { if (new URL(url).protocol === 'https:') shell.openExternal(url); } catch (e) {} return { action: 'deny' }; });
  win.webContents.on('will-navigate', (ev, url) => { if (!url.startsWith('app://')) { ev.preventDefault(); try { if (new URL(url).protocol === 'https:') shell.openExternal(url); } catch (e) {} } });
  win.loadURL('app://aionline/index.html');
  win.on('closed', () => { win = null; });
}

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    const u = new URL(req.url);
    let p = decodeURIComponent(u.pathname); if (p === '/' || p === '') p = '/index.html';
    const f = path.normalize(path.join(WWW, p));
    if (!f.startsWith(WWW)) return new Response('Forbidden', { status: 403 });
    return net.fetch(pathToFileURL(f).toString());
  });
  // The AI Online server only whitelists the phone app's origin; let this window's origin talk to the game routes too.
  session.defaultSession.webRequest.onHeadersReceived({ urls: [API + '/api/games/*', API + '/api/game-auth/poll*'] }, (d, cb) => {
    const h = {};
    for (const k of Object.keys(d.responseHeaders || {})) if (!/^access-control-/i.test(k)) h[k] = d.responseHeaders[k];
    h['Access-Control-Allow-Origin'] = ['app://aionline'];
    h['Access-Control-Allow-Headers'] = ['Authorization, Content-Type'];
    h['Access-Control-Allow-Methods'] = ['GET, PUT, DELETE, OPTIONS'];
    cb({ responseHeaders: h });
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { app.quit(); });
