import { products } from "../data/sampleData";

export default function Challenge07_ListMap() {
  return (
    <ul className="list">
      {products.map((product) => (
        <li key={product.id} className="card">
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  );
}
