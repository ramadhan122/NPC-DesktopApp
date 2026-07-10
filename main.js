const { app, BrowserWindow } = require("electron");

function createWindow() {
    const win = new BrowserWindow({
        width: 510,
        height: 510,
        frame: false,
        transparent: true,
        resizable: false,
        alwaysOnTop: true,
        focusable:false,
        skipTaskbar: true,
        hasShadow: false,
        backgroundColor: "#00000000",
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    win.loadFile("index.html");
    win.setAlwaysOnTop(true, "screen-saver");
}

app.whenReady().then(createWindow);