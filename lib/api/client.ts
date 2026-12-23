import { getBaseUrl } from "./config";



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