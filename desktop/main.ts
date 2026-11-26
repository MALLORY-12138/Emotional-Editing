import { app, BrowserWindow, shell } from 'electron';
import { join } from 'node:path';
import { startUiServer, type UiServer } from '../dist/index.js';

let mainWindow: BrowserWindow | null = null;
let uiServer: UiServer | null = null;

function defaultWorkspace(): string {
  return join(app.getPath('documents'), 'MakeMyClip');
}

async function createMainWindow(): Promise<void> {
  process.env.MAKEMYCLIP_WORKSPACE ??= defaultWorkspace();

  const rendererUrl = process.env.ELECTRON_RENDERER_URL;
  if (!rendererUrl) {
    uiServer = await startUiServer({
      port: 5573,
      openBrowser: false,
    });
  }

  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#111111',
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.once('ready-to-show', () => mainWindow?.show());
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: 'deny' };
  });

  await mainWindow.loadURL(rendererUrl ?? uiServer?.url ?? 'about:blank');

  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  }
}

app.whenReady().then(async () => {
  await createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) void createMainWindow();
  });
});

app.on('before-quit', () => {
  void uiServer?.stop();
  uiServer = null;
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
