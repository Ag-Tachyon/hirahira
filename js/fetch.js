export async function obtenerDatos(url){
  try{
    const response = await fetch(url);
    if(!response.ok) throw new Error(`Error: ${response.status}`)

    const data = response.json();
    return data;
  }
  catch(error){
    console.log(error)
  }
} 