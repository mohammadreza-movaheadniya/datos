import { type PaginationProps } from "../type";

export default function Pagination({ totalPages, currentPage, onPageChange }: PaginationProps) {

  const prevPage = currentPage !== 1 ? currentPage - 1 : undefined
  const nextPage = currentPage !== totalPages ? currentPage + 1 : undefined
  const pages = [prevPage, currentPage, nextPage].filter(Boolean)

  return (
    <div className="center-flex mt-8 gap-2 font-semibold text-lg">
      {/* prev page */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${currentPage === 1 ? "text-gray-600" : null}  text-white px-4 py-2  `}
      >
        Prev
      </button>

      {/* pages */}

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`${page === currentPage ? "bg-blue-700 text-white rounded-lg " : null}  px-4 py-2`}
        >
          {page}
        </button>
      ))}

      {/* next page */}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${currentPage === totalPages ? "text-gray-600" : null}  text-white  px-4 py-2 `}>
        Next
      </button>
    </div>
  );
}
