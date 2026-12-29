
// when api is Error 
export type ApiError = {
    code : string ;
    message : string ;

};


// api meta is how much we have page or limit and ,,,
export type ApiMeta = {
    page : number ; 
    limit : number ; 
    total : number ; 
    totalPages : number ; 
};

// when api is success 
export type ApiSuccess<T> = {
    data : T ;
    success : true ; 
    error : null ; 
    meta : ApiMeta | null;
    
};

// when api is Fail 
export type ApiFailure = {
    data : null ;
    success : false ; 
    error : ApiError ; 
    meta ?:  null;
    
};

export type CreateUserRequest = {
    name : string ; 
    email : string ; 
    password : string ; 
};



export type UpdateUserRequest = {
    name ?: string ; 
    email ?: string ; 
    password ?: string ; 
};


export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;