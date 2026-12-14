import React, { useEffect, useState } from "react";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

export function computeAutoPageSize(mode = "table") {
  if (typeof window === "undefined") return mode === "cards" ? 6 : 10;
  const vh = window.innerHeight || 768;
  const vw = window.innerWidth || 1366;

  if (mode === "cards") {
    const cols = vw <= 1024 ? 2 : 3;
    const availH = Math.max(240, vh - 252);
    const cardRows = Math.max(2, Math.floor(availH / 132));
    return cardRows * cols;
  }

  // Standard & payment data tables: Topbar (46) + Quick Hub (66) + Padding (16) +
  // Header/Search (56) + Table head & borders (46) + Pagination (48) + Cushion (8) = 286px
  const availH = Math.max(190, vh - 286);
  return Math.max(5, Math.floor(availH / 38));
}

export function usePagination(items = [], defaultPageSize = 0, options = {}) {
  const mode =
    typeof defaultPageSize === "object" && defaultPageSize !== null
      ? defaultPageSize.mode || "table"
      : options.mode || "table";

  const [autoSize, setAutoSize] = useState(() => computeAutoPageSize(mode));
  const [manualSize, setManualSize] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    function handleResize() {
      setAutoSize(computeAutoPageSize(mode));
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mode]);

  const pageSize = manualSize || autoSize;
  const safeItems = Array.isArray(items) ? items : [];
  const totalPages = Math.max(1, Math.ceil(safeItems.length / pageSize));

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageItems = safeItems.slice(startIndex, startIndex + pageSize);

  return {
    page: safePage,
    setPage,
    pageSize,
    autoSize,
    isAuto: manualSize === null,
    setPageSize: (nextSize) => {
      if (nextSize === "auto" || nextSize === 0 || nextSize === null) {
        setManualSize(null);
      } else {
        setManualSize(Number(nextSize));
      }
      setPage(1);
    },
    totalPages,
    totalItems: safeItems.length,
    startIndex,
    pageItems,
  };
}

export default function TablePagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  mode = "table",
  pageSizeOptions,
}) {
  const [autoCount, setAutoCount] = useState(() => computeAutoPageSize(mode));

  useEffect(() => {
    function onResize() {
      setAutoCount(computeAutoPageSize(mode));
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mode]);

  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);

  const presets =
    pageSizeOptions ||
    (mode === "cards" ? [6, 9, 12, 15] : [6, 10, 12, 15, 20]);
  const filteredPresets = presets.filter((opt) => opt !== autoCount);
  const selectValue = pageSize === autoCount ? "auto" : String(pageSize);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="vet-pagination-bar" role="navigation" aria-label="Table pagination">
      <div className="vet-pagination-info">
        <span>
          Showing <strong>{start}–{end}</strong> of <strong>{totalItems}</strong>
        </span>
        {onPageSizeChange && (
          <label className="vet-pagination-size">
            <span>{mode === "cards" ? "Cards:" : "Rows:"}</span>
            <select
              value={selectValue}
              onChange={(e) => {
                const val = e.target.value;
                onPageSizeChange(val === "auto" ? "auto" : Number(val));
              }}
            >
              <option value="auto">Auto ({autoCount})</option>
              {filteredPresets.map((opt) => (
                <option key={opt} value={String(opt)}>
                  {opt}
                </option>
              ))}
              {selectValue !== "auto" &&
                !filteredPresets.includes(Number(selectValue)) && (
                  <option value={selectValue}>{selectValue}</option>
                )}
            </select>
          </label>
        )}
      </div>

      <div className="vet-pagination-controls">
        <button
          type="button"
          className="vet-page-btn"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeftRoundedIcon sx={{ fontSize: 17 }} />
          <span>Prev</span>
        </button>

        {pages.map((num) => (
          <button
            key={num}
            type="button"
            className={`vet-page-btn vet-page-num ${num === page ? "is-active" : ""}`}
            onClick={() => onPageChange(num)}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          className="vet-page-btn"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span>Next</span>
          <ChevronRightRoundedIcon sx={{ fontSize: 17 }} />
        </button>
      </div>
    </div>
  );
}
