export default function Pagination({ pagination, onPageChange }) {
  if (!pagination) return null;
  const { currentPage: page, totalPages } = pagination;
  if (totalPages < 2 && page === 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center gap-3">
      <button
        type="button" className="property-button disabled:opacity-50" disabled={page <= 1}
        onClick={() => onPageChange(Math.min(page - 1, Math.max(1, totalPages)))}
      >
        Previous
      </button>
      <span className="text-sm">Page {page} of {Math.max(1, totalPages)}</span>
      <button
        type="button" className="property-button disabled:opacity-50" disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
