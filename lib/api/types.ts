// massege for describe about error and code is the codes is wrong
type ApiError = {
    code : string ;
    message : string;
};
// number of page , 
type ApiMeta = {
    page : number ;
    limit : number ;
    total : number ;
    totalPages : number;
};
/// when the api is success 
type ApiSuccess<T> = {
    success : true ;
    error : null;
    data :  T  ; 
    meta : ApiMeta | null;
    
};

// api is fail 
type ApiFailure = {
    success : false ;
    error : ApiError;
    data :  null  ; 
    meta :  null;
    
};


type ApiResponse<T> = ApiFailure | ApiSuccess<T>;