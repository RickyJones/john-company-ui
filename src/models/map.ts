export class Map {
    constructor(punjab: Region, deli: Region,
        bengal: Region, bombay: Region, maratha: Region,
        hyderabad: Region, mysore: Region, madras: Region
    ){}
}

export class Region {
    orders: Order[] = [];
    name: RegionName
    constructor(name: RegionName, numOrders: number){
        this.name = name;
        for(let i = 0; i < numOrders; i++){
            this.orders.push(new Order(i, this));
        }
    }

}

export class Order {
    status: OrderState = OrderState.Open
    region: Region
    northernIndex: number
    connectedOrders: Order[] = []
    id: string = crypto.randomUUID()
    constructor(northernIndex: number, region: Region){
        this.region = region;
        this.northernIndex = northernIndex;
    }
}

export enum OrderState {
    Open,
    Closed
}

export enum RegionName {
    Punjab,
    Deli,
    Bengal,
    Bombay,
    Maratha,
    Hyderabad,
    Mysore,
    Madras
}