
export function serializer(param: Record<string, string | number | boolean>) : string {
    const params = new URLSearchParams();
     Object.entries(param).forEach(([key, value]) => {
     params.append(key , String(value))
})
return params.toString();
 
};

export function serializeBody(data : unknown): string{
    const result = JSON.stringify(data);
    if(result === undefined){
        return "" ; }
    return result;

};
export async function parseResponse(response : Response) : Promise<unknown> {
   const data = await response.json();
   return data;  
};