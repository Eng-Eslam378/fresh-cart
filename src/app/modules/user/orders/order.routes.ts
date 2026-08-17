


export const ORDER_ROUTES=[
    {
        path:'address/:id',
        loadComponent:()=>import('./pages/address/address.component').then((c)=>c.AddressComponent), title:'address'
    }
    
]