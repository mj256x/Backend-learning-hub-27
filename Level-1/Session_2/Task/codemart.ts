/*
* Part 0 - The Buggy JavaScript

function calculateOrderTotal(items, discount) {
    let total = 0;
    items.forEach(item => {
        total += item.price * item.quantity;
    });
    return total - discount;
}

const items = [
    {
        price: "250 EGP",
        quantity: 2
    },
    {
        price: 100,
        quantity: 1
    }
]

const order = {
    customer: "Layla",
    orderItems: items
}

console.log(calculateOrderTotal(order.orderItems, "50"));
console.log(order.shippingAddress.city);

// Basically because JS is a dynamic programming language, which means it checks the type at runtime, not compile time (while you are coding).

 */

// ============================================================
// Part 1 - Add Types
// ============================================================
interface item {
    price: number;
    quantity: number;
}

// function calculateOrderTotal(items: item[], discount:number):number {
//     let total = 0;
//     items.forEach(item => {
//         total += item.price * item.quantity;
//     });
//     return total - discount;
// }

// const items: item[] = [
//     {
//         price: "250 EGP",
//         quantity: 2
//     },
//     {
//         price: 100,
//         quantity: 1
//     }
// ]

// const order = {
//     customer: "Layla",
//     orderItems: items,
// }


// console.log(calculateOrderTotal(order.orderItems, "50"));
// console.log(order.shippingAddress.city);

// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending"|"shipped"|"delivered"|"cancelled";

function canCancelOrder(status: OrderStatus): boolean{
    return (status === "pending" || status === "shipped" ? true : false);
}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
// console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [number, number];

let Warehouse1: WarehouseBin = [2, 4];
console.log(Warehouse1);
// let Warehouse2: WarehouseBin = [2, "A"];

// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //

interface Product { 
    id: string, 
    name: string, 
    price: number, 
    costPrice: number
}

interface OrderItem {
    product: Product, 
    quantity: number
}

interface Order {
    id: string, 
    customer: string, 
    items: OrderItem[], 
    status: OrderStatus, 
    shippedAt?: string, 
    readonly createdAt: string
}

// b) Create some data //

let product: Product = {
    id: "101",
    name: "RTX 5090 5090GB VRAM",
    price: 99,
    costPrice: 101
};

let orderItem: OrderItem = {
    product: product,
    quantity: 2
}

let pendingOrder: Order = {
    id: "101",
    customer: "Layla",
    items: [orderItem],
    status: "pending",
    createdAt: new Date().toISOString()
};

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
// pendingOrder.status = "refunded";

// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount:number = 0):number {
    let total = 0;
    items.forEach(item => {
        total += item.product.price * item.quantity;
    });
    return total - discount;
}

console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

const products:Product[] = [product];

function findProductById(id: number | string):Product | undefined{
    let StringId = typeof id === "number" ? String(id) : id;
    for (const product of products){
        if (product.id === StringId){
            return product;
        }
    }
    return;
};

console.log(findProductById("101"));
console.log(findProductById(101));
const notFound = findProductById(1001);

if (!notFound){
    console.log("Product Was not Found");
}

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(x: T[]):T | undefined {
    return x[0];
}

console.log(getFirst(pendingOrder.items));
console.log(getFirst(["A", "B", "C"]));
console.log(getFirst([]));

interface ApiResponse<T> {
    data: T;
    message: string;
}

let order:ApiResponse<Order> = {
    data: pendingOrder,
    message: "Ay7aga"
};

console.log(order);

let product78:ApiResponse<Product> = {
    data: product,
    message: "Ay7aga"
};

console.log(product78);

// order.data = "Ay7aga";

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id"|"name">;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

const product1: NewProduct = {name:"ahmed", price: 50, costPrice: 100};
const product2: ProductPreview = {id: "5", name:"ahmed"};
const product3: ProductUpdate = {};
const product4: PublicProduct = {id: "34", name:"aslan", price: 520};
console.log(product1);
console.log(product2);
console.log(product3);
console.log(product4);

function createProduct(input: NewProduct): Product{
    return {
        id: "456",
        ...input
    }
}

console.log(createProduct(product1));

function updateProduct(product: Product, changes: ProductUpdate): Product{
    return {
        ...product, 
        ...changes
    }
}

const updatedProduct = updateProduct(product, {price: 2000});
console.log("Original Product", product);
console.log("Updated Product", updatedProduct);

function toPublicProduct(product: Product): PublicProduct{
    return {
        id: product.id,
        name: product.name,
        price: product.price
    }
}

const publicItem = toPublicProduct(product);
console.log("Public Product:", publicItem);
// console.log(publicItem.costPrice);