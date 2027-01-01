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




export async function request(endpoint :string , options? : RequestInit ) {

    const headers = new Headers(options?.headers);

    if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

    const url = `${getBaseUrl()}${endpoint}`;
    // request for url
const response = await fetch(url, {
  ...options,
  headers,
});
    // when we have error 404 or 400 or 500

    if(!response.ok){
        throw new Error(`error is : ${response.status}`)
    };
    // response is ok we don't have error I make a variable and awair a promise of jason
    const data = await response.json();
    // then return data 
    return data;
    
}
