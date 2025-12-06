import React from "react";

function Pagination({ page, totalPages, setPage }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        style={{ padding: "10px", marginRight: "10px" }}
      >
        Prev
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        style={{ padding: "10px", marginLeft: "10px" }}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
