export interface Customer {

    id:number;

    name:string;

    email:string;

    avatar:string;

    company:string;

    city:string;

    country:string;

    phone:string;

    age:number;

    orders:number;

    totalSpent:number;

    averageOrder:number;

    status:"Active"|"Inactive"|"Premium";

    lastPurchase:string;
}