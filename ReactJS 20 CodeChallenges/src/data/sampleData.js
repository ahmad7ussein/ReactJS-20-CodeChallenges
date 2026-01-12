export const products = [
  { id: 1, name: "Laptop", price: 1200, available: true },
  { id: 2, name: "Headphones", price: 180, available: true },
  { id: 3, name: "Keyboard", price: 90, available: false },
  { id: 4, name: "Mouse", price: 45, available: true },
  { id: 5, name: "Monitor", price: 320, available: false },
  { id: 6, name: "Webcam", price: 75, available: true },
];

export const items = [
  { id: 1, name: "Apples", available: true },
  { id: 2, name: "Bananas", available: true },
  { id: 3, name: "Carrots", available: false },
  { id: 4, name: "Dates", available: true },
  { id: 5, name: "Eggs", available: false },
];

export const editableItems = [
  { id: 1, name: "Read docs" },
  { id: 2, name: "Build UI" },
  { id: 3, name: "Fix bugs" },
];

export const todoItems = [
  { id: 1, text: "Practice hooks", done: false },
  { id: 2, text: "Review PRs", done: true },
  { id: 3, text: "Write tests", done: false },
];

export const paginatedItems = [
  { id: 1, name: "Alpha" },
  { id: 2, name: "Bravo" },
  { id: 3, name: "Charlie" },
  { id: 4, name: "Delta" },
  { id: 5, name: "Echo" },
  { id: 6, name: "Foxtrot" },
  { id: 7, name: "Golf" },
  { id: 8, name: "Hotel" },
  { id: 9, name: "India" },
  { id: 10, name: "Juliet" },
  { id: 11, name: "Kilo" },
  { id: 12, name: "Lima" },
];

export const sortableItems = [
  { id: 1, name: "Notebook", price: 8 },
  { id: 2, name: "Pen", price: 2 },
  { id: 3, name: "Backpack", price: 40 },
  { id: 4, name: "Marker", price: 3 },
  { id: 5, name: "Calculator", price: 25 },
];

export const largeList = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  name: `Item ${index + 1}`,
}));
