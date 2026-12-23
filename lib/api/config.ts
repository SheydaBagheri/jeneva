
export function getBaseUrl ():string {
const baseUrl = process.env.API_BASE_URL;

if (!baseUrl) {
  throw new Error("API_BASE_URL is not defined");
}

return baseUrl

}