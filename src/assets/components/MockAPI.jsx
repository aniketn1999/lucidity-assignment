const warehouseItems = [
  {
    id: 1,
    name: "Bluetooth headset",
    category: "Electronic",
    price: 5,
    quantity: 5,
    available: true,
  },
  {
    id: 2,
    name: "Edifier M34560",
    category: "Electronic",
    price: 5,
    quantity: 0,
    available: false,
  },
  {
    id: 3,
    name: "Sony 4K 55 inch ultra TV",
    category: "Electronic",
    price: 50,
    quantity: 17,
    available: true,
  },
  {
    id: 4,
    name: "Samsung 55 inch TV",
    category: "Electronic",
    price: 500,
    quantity: 50,
    available: true,
  },
  {
    id: 5,
    name: "Samsung S24 Ultra",
    category: "Phone",
    price: 50,
    quantity: 0,
    available: false,
  },
  {
    id: 6,
    name: "Apple iPhone 15",
    category: "Phone",
    price: 80,
    quantity: 20,
    available: true,
  },
  {
    id: 7,
    name: "Dell Inspiron Laptop",
    category: "Electronic",
    price: 700,
    quantity: 8,
    available: true,
  },
  {
    id: 8,
    name: "Wireless Mouse",
    category: "Accessory",
    price: 10,
    quantity: 100,
    available: true,
  },
  {
    id: 9,
    name: "Mechanical Keyboard",
    category: "Accessory",
    price: 30,
    quantity: 0,
    available: false,
  },
  {
    id: 10,
    name: "Canon DSLR Camera",
    category: "Electronic",
    price: 900,
    quantity: 6,
    available: true,
  },
];

export const fetchWarehouseItems = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(warehouseItems);
    }, 100);
  });
};

async function loadInventory() {
  try {
    const data = await fetchWarehouseItems();
    // console.log(data);
  } catch (err) {
    console.error("Failed to load inventory", err);
  }
}

loadInventory();
