/*
 *Part 0 - The Buggy JavaScript
 
 function calculateOrderTotal(items, discount){

   let total=0

   for(let i=0;i<items.length;i++){

      total+=(items[i].price * items[i].quantity)

    }

   return total-discount
 }

 let order = {

     customer:"Layla",

     items : [{ price: "250 EGP", quantity: 2 } ,
         { price: 100, quantity: 1 }]

    }
 
console.log(calculateOrderTotal(order.items, "50"))
console.log(order.shippingAddress.city)
*/


// ============================================================
// Part 1 - Add Types
// ============================================================

/*function calculateOrderTotal(items:{price:number,quantity:number}[], discount:number):number{

   let total=0

   for(let i=0;i<items.length;i++){

      total+=(items[i].price * items[i].quantity)

    }

   return total-discount
 }*/

 /*let order = {

     customer:"Layla",

     items : [{ price: "250 EGP", quantity: 2 } ,
         { price: 100, quantity: 1 }]

    }
 
console.log(calculateOrderTotal(order.items, "50"))
console.log(order.shippingAddress.city)*/


// ============================================================
// Part 2 - Order Status
// ============================================================

   type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled"


   function canCancelOrder(status: OrderStatus): boolean{

          if(status === "pending" || status === "shipped")
            return true;

          else 
            return false;

   }

   console.log(canCancelOrder("pending"))
   console.log(canCancelOrder("delivered"))
   //console.log(canCancelOrder("refunded"))

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

   type WarehouseBin = [aisle:number, shelf:number]

   let test1:WarehouseBin=[4,12]
   console.log(test1)

   //let test2:WarehouseBin=[12,"A"]


// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces

     interface Product{

      id:string,
      name:string,
      price:number,
      costPrice:number

     }

     interface OrderItem{

      product:Product,
      quantity:number

     }

     interface Order{

      id:string,
      customer:string,
      items:OrderItem[]
      status:OrderStatus,
      shippedAt?:string,
      readonly createdAt:string

     }

// b) Create some data 

let product:Product ={

      id:"101",
      name:"Powerbank",
      price:1500,
      costPrice:1200

}

let pendingOrder:Order ={

      id:"1",
      customer:"Layla",
      items:[{
         product:product,
         quantity:2
  }],
      status:"pending",
      createdAt: new Date().toISOString()

}

// c) Ship it 

pendingOrder.status="shipped"
pendingOrder.shippedAt=new Date().toISOString()

console.log(pendingOrder)

//pendingOrder.status = "refunded"

// d) Test `readonly`

//pendingOrder.createdAt="2020-01-01"

// e) Update the total function

function calculateOrderTotal(items: OrderItem[], discount: number = 0) {

    for (let i = 0; i < items.length; i++) {
        items[i].product.price += items[i].product.price * items[i].quantity
        items[i].product.price-= discount
      }
  
     for (let i = 0; i < items.length; i++) {
      return items[i].product.price
    }
  }
  
console.log(calculateOrderTotal(pendingOrder.items))

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id:string|number){

    id = id.toString()

    if(id === product.id)
      return product

    else if (id !== product.id)
      console.log("Product not found")

}

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst <T> (array: T[]): T | undefined {
  return array[0];
}

console.log(getFirst(pendingOrder.items))
console.log(getFirst(["Menna", "Layla", "Salma"]))
console.log(getFirst([]))

interface ApiResponse<T> {
  data: T;
  message: string;
}

let response:ApiResponse<Order> = {

  data: pendingOrder,
  message: "Order fetched successfully"

}

let productResponse:ApiResponse<Product> = {

 // data:"Hello",
  data: product,
  message: "Product fetched successfully"
  

}

console.log(response)
console.log(productResponse)

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">
type ProductPreview = Pick<Product, "id"|"name">
type ProductUpdate = Partial<Omit<Product, "id">>
type PublicProduct = Omit<Product, "costPrice">

const newProduct: NewProduct = {
  name: "Keyboard",
  price: 2000,
  costPrice: 1600,
}

const previewProduct: ProductPreview = {
  id: product.id,
  name: product.name,
}

const updatedProduct: ProductUpdate = {
  price: 2200,
};

const publicProduct: PublicProduct = {
  id: product.id,
  name: product.name,
  price: product.price,
};

console.log(newProduct, previewProduct, updatedProduct, publicProduct);


function createProduct(anewproduct: NewProduct): Product {
  return {
    id: "5",
    ...anewproduct,
  }
}

const created = createProduct({
  name: "Smartwatch",
  price: 2500,
  costPrice: 2000,
})
console.log("Created Product:", created);

function updateProduct(updatedProduct: Product, changes: ProductUpdate): Product {
  return {
    ...updatedProduct,
    ...changes,
  };
}

const updated = updateProduct(product, { price: 1750 });
console.log("Original:", product);
console.log("Updated:", updated);

function toPublicProduct(product: Product): PublicProduct {
  const { costPrice, ...publicFields } = product;
  return publicFields;
}

const publicProd = toPublicProduct(product);
console.log("Public:", publicProd);
// console.log(publicProd.costPrice);




/*
searched for the ... operator which I used in step 7

in the part of searching for the product using the id 
we didn't have the function to updaye it but I created it from the start
but I feel that if we have an array of products 
that would be better to the search function
*/