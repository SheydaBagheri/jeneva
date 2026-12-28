export function serializer(param: Record<string, string | number | boolean>) : string {
    const params = new URLSearchParams();
     Object.entries(param).forEach(([key, value]) => {
     params.append(key , String(value))
})
return params.toString();


    
}