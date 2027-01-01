type ProductFilters = {
    category ?: string ;
    page ?: number ;
    search ?: string;

};

export const productKeys = {
    all: ["products"],

    detail: (id: number) => ["products", id],

    list : (filters: ProductFilters)=> [filters]
    
};
