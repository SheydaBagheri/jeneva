import type { ApiFailure, ApiMeta, ApiSuccess } from "./types";

export function successResponse<T>
 (data : T , meta :ApiMeta | null = null )
 : ApiSuccess<T> {
 return{
    success : true ,
    data ,
    meta ,
    error : null ,  
 };
 };



export function errorResponse
 (code : string , message : string)
 : ApiFailure{
 return{
    success : false ,
    data : null ,
    meta : null ,
    error : {code , message} ,  
 };
 };