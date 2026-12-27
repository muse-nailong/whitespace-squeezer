import{readFileSync}from"fs";
const b=readFileSync(process.argv[2]);
let o=0,p=false,ls=true;
for(let i=0;i<b.length;i++){const c=b[i];
 if(c===10){p=false;ls=true;b[o++]=10}
 else if(c===32||c===9||c===13){if(!ls)p=true}
 else{if(p){b[o++]=32;p=false}ls=false;b[o++]=c}}
process.stdout.write(b.subarray(0,o));
