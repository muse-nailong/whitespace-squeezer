import{readdirSync,readFileSync,writeFileSync}from"fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
function squeeze(b){let o=0,p=false,ls=true;for(let i=0;i<b.length;i++){const c=b[i];if(c===10){p=false;ls=true;b[o++]=10}else if(c===32||c===9||c===13){if(!ls)p=true}else{if(p){b[o++]=32;p=false}ls=false;b[o++]=c}}return b.subarray(0,o)}
let files=[];try{files=readdirSync(I).filter(f=>f.endsWith(".in"))}catch{}
if(files.length)for(const f of files)writeFileSync(O+"/"+f.slice(0,-3)+".out",squeeze(readFileSync(I+"/"+f)));
else if(process.argv[2])process.stdout.write(squeeze(readFileSync(process.argv[2])));
