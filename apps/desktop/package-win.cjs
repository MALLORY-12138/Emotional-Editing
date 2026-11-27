const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "../..");
if (process.platform !== "win32" || process.arch !== "x64") throw new Error("Build the portable app on Windows x64.");
const release = path.join(root,"release","win-x64");
const appDir = path.join(release,"resources","app");
fs.mkdirSync(appDir,{recursive:true});
fs.cpSync(path.dirname(require("electron")),release,{recursive:true});
fs.renameSync(path.join(release,"electron.exe"),path.join(release,"Emotional editing.exe"));
for(const entry of ["apps/desktop/main.cjs","apps/web/dist","third_party"]) {
  const dest=path.join(appDir,entry);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.cpSync(path.join(root,entry),dest,{recursive:true});
}
const {name,productName,version,main}=require("../../package.json");
fs.writeFileSync(path.join(appDir,"package.json"),JSON.stringify({name,productName,version,main}));
console.log(path.join(release,"Emotional editing.exe"));
