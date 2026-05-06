const API='YOUR_GOOGLE_APPS_SCRIPT_URL';

export async function getProducts(){
 const res=await fetch(API);
 return await res.json();
}

export async function addProduct(data){
 await fetch(API,{method:'POST',body:JSON.stringify(data)});
}

export async function deleteProduct(id){
 await fetch(API,{method:'POST',body:JSON.stringify({action:'delete',id})});
}