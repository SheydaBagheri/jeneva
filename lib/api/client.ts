import { getBaseUrl } from "./config";
import { defaultHeaders } from "./headers";


export async function client(endpoint : string , options?: RequestInit ){
    const url = `${getBaseUrl()}${endpoint}`;
    const headers = new Headers(defaultHeaders);

    const customHeaders = new Headers(options?.headers);

customHeaders.forEach((value, key) => {
    headers.set(key, value);
  });

    const response = await fetch(url , {...options , headers});

    if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
    };
    const data = await response.json();
    return data;
    
}