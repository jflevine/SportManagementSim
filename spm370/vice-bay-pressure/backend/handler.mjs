// Read-only release diagnostics. Gameplay and assessment never use this endpoint.
export function createHandler() {
  return request => {
    const headers = {'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'};
    if (!['GET','HEAD'].includes(request.method)) return new Response(JSON.stringify({error:'Collection is disabled. Keep progress in your browser and submit in Canvas.'}),{status:405,headers:{...headers,allow:'GET, HEAD'}});
    const path = new URL(request.url).pathname.replace(/\/$/,'');
    if (!path.endsWith('/health')) return new Response(JSON.stringify({error:'Not found'}),{status:404,headers});
    const release = {game:'vice-bay-pressure',version:5,progress:'browser-local',assessment:'canvas-text-entry',collectsStudentData:false};
    return new Response(request.method==='HEAD'?null:JSON.stringify(release),{status:200,headers});
  };
}
