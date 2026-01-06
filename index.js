//Задание 1
function calculateTotal(price, quantity, discount) {
  if (discount === void 0) {
    discount = 0;
  }
  return price * quantity * (1 - discount);
}
console.log(calculateTotal(100, 2)); // без скидки
console.log(calculateTotal(100, 2, 0.1)); // со скидкой
//Задание 2
var id;
function displayId(id) {
  if (typeof id === "string") {
    console.log("ID:", id.toUpperCase());
  } else {
    console.log("ID:", id * 10);
  }
}
displayId("abc123");
displayId(5);
//Задание 3
var orders = [
  { orderId: "O-1", amount: 200, status: "pending" },
  { orderId: "O-2", amount: 350, status: "shipped" },
  { orderId: "O-3", amount: 500, status: "delivered" },
  { orderId: "O-4", amount: 150, status: "pending" },
];
function filterOrdersByStatus(orders, status) {
  return orders.filter(function (order) {
    return order.status === status;
  });
}
console.log(filterOrdersByStatus(orders, "pending"));
//Задание 4
function updateStock(inventory, productInfo) {
  var productName = productInfo[0],
    quantityChange = productInfo[2];
  if (inventory[productName]) {
    inventory[productName] += quantityChange;
  } else {
    inventory[productName] = quantityChange;
  }
  return inventory;
}
var inventory = {
  Apple: 10,
  Banana: 5,
};
var productInfo = ["Apple", 20, 3];
console.log(updateStock(inventory, productInfo));
