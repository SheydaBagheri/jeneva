import { getBaseUrl } from "./config";
import { normalizeError } from "./errors";
import { defaultHeaders } from "./headers";


export async function client(endpoint : string , options?: RequestInit ){
    const url = `${getBaseUrl()}${endpoint}`;
    const headers = new Headers(defaultHeaders);
    const timeoutSignal = AbortSignal.timeout(10000);

    const customHeaders = new Headers(options?.headers);

customHeaders.forEach((value, key) => {
    headers.set(key, value);
  });
  try{

    const response = await fetch(url , {...options , headers , signal: timeoutSignal}  );

    if(!response.ok){
       return normalizeError(null,response.status)
    };

    const data = await response.json();
    return data;
}catch(error){
   return normalizeError(error )


}
    
}; 

