const {app,BrowserWindow,protocol,net,session,shell}=require('electron');
const path=require('path');const {pathToFileURL}=require('url');
protocol.registerSchemesAsPrivileged([{scheme:'sylt',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,corsEnabled:true}}]);
app.setName('S69');app.setPath('userData',path.join(app.getPath('appData'),'SYLT'));
const ALLOW=['media','midi','clipboard-sanitized-write','clipboard-read','fullscreen'];
function createWindow(){
  const win=new BrowserWindow({width:1180,height:920,minWidth:380,minHeight:560,title:'S69',backgroundColor:'#d9d7d1',
    webPreferences:{contextIsolation:true,sandbox:true,backgroundThrottling:false,autoplayPolicy:'no-user-gesture-required'}});
  win.loadURL('sylt://app/index.html');
  win.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/i.test(url))shell.openExternal(url);return{action:'deny'};});
  win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('sylt://')){e.preventDefault();if(/^https?:/i.test(url))shell.openExternal(url);}});
}
app.whenReady().then(()=>{
  const root=path.join(__dirname,'web');
  protocol.handle('sylt',req=>{
    const u=new URL(req.url);let p=decodeURIComponent(u.pathname);if(!p||p==='/')p='/index.html';
    const f=path.normalize(path.join(root,p));if(!f.startsWith(root))return new Response('',{status:403});
    return net.fetch(pathToFileURL(f).toString());
  });
  session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(ALLOW.includes(perm)));
  session.defaultSession.setPermissionCheckHandler((wc,perm)=>ALLOW.includes(perm));
  createWindow();
  app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
