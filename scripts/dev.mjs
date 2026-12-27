import {spawn} from "node:child_process";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const args=process.argv.slice(2).filter(a=>a!=="--strictPort").map(a=>a==="--host"?"--hostname":a);
const child=spawn(process.execPath,[require.resolve("next/dist/bin/next"),"dev",...args],{stdio:"inherit"});
child.on("exit",code=>process.exit(code??0));
for(const event of ["SIGTERM","SIGINT"])process.on(event,()=>child.kill(event));
