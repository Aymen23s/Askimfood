export async function readSmallJson(request){
  const stream=request.body?.getReader();
  if(!stream)throw new Error("invalid_order");
  const decoder=new TextDecoder();let body="",bytes=0;
  for(;;){
    const {done,value}=await stream.read();
    if(done)break;
    bytes+=value.byteLength;
    if(bytes>8192){await stream.cancel();throw new Error("too_large");}
    body+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(body+decoder.decode());
}
