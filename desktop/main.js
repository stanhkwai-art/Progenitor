const { app, BrowserWindow, Menu, session, shell } = require('electron');
const path = require('path');
// 存檔位置由第一個 Windows 版開始就係呢個資料夾，唔好改，否則升級後會唔見進度
app.setPath('userData', path.join(app.getPath('appData'), 'BurnToSpace'));
app.setAppUserModelId('game.progenitor.desktop');
let win = null;
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    session.defaultSession.setSpellCheckerEnabled(false); session.defaultSession.setSpellCheckerLanguages([]); // 唔好上網下載字典，遊戲完全離線
    Menu.setApplicationMenu(null);
    win = new BrowserWindow({ width: 1366, height: 820, minWidth: 960, minHeight: 600, show: false, backgroundColor: '#0E1B2A', title: '開創者 Progenitor', webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false } });
    const show = () => { if (win && !win.isVisible()) { win.maximize(); win.show(); } };
    win.once('ready-to-show', show); setTimeout(show, 5000); // 顯示卡太慢都一定會開到視窗
    win.on('closed', () => { win = null; });
    win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
    win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) e.preventDefault(); });
    win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen()); });
    win.loadFile(path.join(__dirname, 'game', 'index.html'));
  });
  app.on('window-all-closed', () => app.quit());
}
