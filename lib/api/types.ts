// massege for describe about error and code is the codes is wrong
export type ApiError = {
    code : string ;
    message : string;
};
// number of page , 
export type ApiMeta = {
    page : number ;
    limit : number ;
    total : number ;
    totalPages : number;
};
/// when the api is success 
export type ApiSuccess<T> = {
    success : true ;
    error : null;
    data :  T  ; 
    meta : ApiMeta | null;
    
};

// api is fail 
export type ApiFailure = {
    success : false ;
    error : ApiError;
    data :  null  ; 
    meta :  null;
    
};


export type CreateUserRequest = {
    name : string ;
    email : string ; 
    password : string ;

};

export type UpdateUserRequest = {
    name ?: string ; 
    email?: string ; 
};




export type ApiResponse<T> = ApiFailure | ApiSuccess<T>; 