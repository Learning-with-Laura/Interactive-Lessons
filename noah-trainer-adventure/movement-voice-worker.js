// Prepare the approved Santa voice off the lesson's display thread.
let engine=null;
let queue=Promise.resolve();
self.onmessage=({data})=>{
 if(data?.kind!=="generate")return;
 queue=queue.then(async()=>{
  const {id,text}=data;
  try{
   if(!engine){
    const {KokoroTTS}=await import("https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js");
    engine=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"wasm"});
   }
   const audio=await engine.generate(text,{voice:"am_santa",speed:1.08});
   const wav=await audio.toBlob().arrayBuffer();
   self.postMessage({kind:"ready",id,wav},[wav]);
  }catch(error){self.postMessage({kind:"error",id,message:String(error?.message||error)})}
 });
};