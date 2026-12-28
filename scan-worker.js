// 読み取り専用の裏方。画面を止めずにコードを探す
self.window=self;
importScripts('zxing.js','zxing-wasm.js');
const b=atob(self.ZXING_WASM),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);delete self.ZXING_WASM;
const ready=ZXingWASM.prepareZXingModule({overrides:{wasmBinary:u.buffer},fireImmediately:true});
ready.then(()=>postMessage({ready:1}),()=>postMessage({ready:0}));
onmessage=async e=>{const{id,buf,w,h,o}=e.data;try{await ready;const r=await ZXingWASM.readBarcodes(new ImageData(new Uint8ClampedArray(buf),w,h),o);postMessage({id,r:r.filter(x=>x.isValid&&x.text).map(x=>({text:x.text,format:String(x.format)}))})}catch(x){postMessage({id,r:[]})}};
