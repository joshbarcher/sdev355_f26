function Pager({ page, pageCount, onChange }) {
  return (
    <div className="pager">
      <button className="pager-step"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}>
        ← Prev
      </button>
      <span className="pager-where">
        page {page} of {pageCount}
      </span>
      <button className="pager-step"
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}>
        Next →
      </button>
    </div>
  );
}
export default Pager;
