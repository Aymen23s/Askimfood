const branches=new Set(["El Hadjar","Sidi Amar"]);
export function classifyKitchenOrder(label){
 const value=typeof label==="string"?label.trim():"";
 const test=value.startsWith("TEST ");
 const [kind,branch,...rest]=(test?value.slice(5):value).split(" · ");
 if(!branches.has(branch))return {test,branch:null,kind:null,table:null};
 if(kind==="RETRAIT WEB"&&!rest.length)return {test,branch,kind:"pickup",table:null};
 const table=rest.join(" · ").trim();
 if(kind==="SUR PLACE"&&table)return {test,branch,kind:"dine-in",table};
 return {test,branch:null,kind:null,table:null};
}
export function matchesKitchenQueue(label,selection){
 const order=classifyKitchenOrder(label);
 if(selection==="all")return !order.test;
 if(selection==="test")return order.test;
 if(selection.startsWith("test:"))return order.test&&order.branch===selection.slice(5);
 return !order.test&&order.branch===selection;
}
