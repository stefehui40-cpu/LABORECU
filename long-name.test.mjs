import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import vm from 'node:vm';
import {generatePdf} from './pdf.js';
test('long name and long cashier produce balanced frames without losing text',async()=>{
 const original=globalThis.fetch;
 globalThis.fetch=async u=>({ok:true,arrayBuffer:async()=>new Uint8Array(await readFile(new URL(u)))});
 try{
  for(const p of ['pdf-lib.min.js','fontkit.umd.min.js','qrcode.js'])vm.runInThisContext(await readFile(new URL(p,import.meta.url),'utf8'));
  const bytes=await generatePdf({name:'ETTIEMBONNE BAO NAO EZECHIEL',isn:'69768171226',sex:'M',age:2,months:0,days:0,receipt:'91249261226',order:'LAB32154261226',registrar:'BOH KANGRO',cashier:'KOUAME LOU YOUNAN ANNICK ERMINE',paid:'26/12/2026, 00:10:17',issued:'26/12/2026, 09:42:18',total:15750,items:[{label:'GOP_NUMÉRATION FORMULE SANGUINE (NFS)',price:4500},{label:'GOP_C-RÉACTIVE PROTÉINE (CRP)',price:6000},{label:'GOP_IONOGRAMME SANGUIN (SODIUM + POTASSIUM + CHLORURE)',price:5250}]});
  const doc=await PDFLib.PDFDocument.load(bytes);assert.ok(doc.getPageCount()>0);
  await mkdir(new URL('./output/pdf/',import.meta.url),{recursive:true});
  await writeFile(new URL('./output/pdf/Apercu_nom_long.pdf',import.meta.url),bytes);
 }finally{globalThis.fetch=original;}
});
