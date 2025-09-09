import { Fragment } from 'react/jsx-runtime';

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
  if (!totalPages) return null;
  const canPrev = page > 1;
  const canNext = page < totalPages;

  function goto(page: number) {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const pages = new Set(
    [1, totalPages, page - 2, page - 1, page, page + 1, page + 2].filter(
      (p) => p >= 1 && p <= totalPages
    )
  );
  const ordered = [...pages].sort((a, b) => a - b);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 my-6">
      <button
        className="rounded-xl px-3 py-2 border border-slate-300 bg-white hover:bg-slate-900 hover:text-white disabled:cursor-default disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-900"
        onClick={() => goto(page - 1)}
        disabled={!canPrev}
      >
        Anterior
      </button>

      {ordered.map((p, i) => {
        const prev = ordered[i - 1];
        const showDots = prev && p - prev > 1;
        return (
          <Fragment key={p}>
            {showDots && <span className="px-1">…</span>}
            <button
              onClick={() => goto(p)}
              className={`rounded-xl px-3 py-2 border cursor-pointer hover:bg-slate-900 hover:text-white ${
                p === page
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white hover:bg-slate-50'
              }`}
            >
              {p}
            </button>
          </Fragment>
        );
      })}

      <button
        className="rounded-xl px-3 py-2 border border-slate-300 bg-white cursor-pointer hover:bg-slate-900 hover:text-white disabled:cursor-default disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-900"
        onClick={() => goto(page + 1)}
        disabled={!canNext}
      >
        Próxima
      </button>

      <span className="text-sm text-slate-500 ml-2">
        Página {page} de {totalPages}
      </span>
    </div>
  );
};
