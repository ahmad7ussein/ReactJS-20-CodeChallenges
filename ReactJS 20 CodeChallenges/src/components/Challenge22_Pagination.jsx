import { useState } from "react";
import { paginatedItems } from "../data/sampleData";

const PAGE_SIZE = 5;

export default function Challenge22_Pagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(paginatedItems.length / PAGE_SIZE);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = paginatedItems.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <div className="section">
      <ul className="list">
        {pageItems.map((item) => (
          <li key={item.id} className="card">
            {item.name}
          </li>
        ))}
      </ul>
      <div className="row">
        <button
          className="button secondary"
          type="button"
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="button secondary"
          type="button"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
