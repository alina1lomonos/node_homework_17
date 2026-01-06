//Задание 1
function calculateTotal(
  price: number,
  quantity: number,
  discount: number = 0
): number {
  return price * quantity * (1 - discount);
}

console.log(calculateTotal(100, 2)); // без скидки
console.log(calculateTotal(100, 2, 0.1)); // со скидкой

//Задание 2
let id: string | number;

function displayId(id: string | number): void {
  if (typeof id === "string") {
    console.log("ID:", id.toUpperCase());
  } else {
    console.log("ID:", id * 10);
  }
}

displayId("abc123");
displayId(5);

//Задание 3
type OrderStatus = "pending" | "shipped" | "delivered";

interface Order {
  orderId: string;
  amount: number;
  status: OrderStatus;
}

const orders: Order[] = [
  { orderId: "O-1", amount: 200, status: "pending" },
  { orderId: "O-2", amount: 350, status: "shipped" },
  { orderId: "O-3", amount: 500, status: "delivered" },
  { orderId: "O-4", amount: 150, status: "pending" },
];

function filterOrdersByStatus(orders: Order[], status: OrderStatus): Order[] {
  return orders.filter((order) => order.status === status);
}

console.log(filterOrdersByStatus(orders, "pending"));

//Задание 4
type ProductInfo = [string, number, number];

function updateStock(
  inventory: Record<string, number>,
  productInfo: ProductInfo
): Record<string, number> {
  const [productName, , quantityChange] = productInfo;

  if (inventory[productName]) {
    inventory[productName] += quantityChange;
  } else {
    inventory[productName] = quantityChange;
  }

  return inventory;
}

const inventory = {
  Apple: 10,
  Banana: 5,
};

const productInfo: ProductInfo = ["Apple", 20, 3];

console.log(updateStock(inventory, productInfo));
