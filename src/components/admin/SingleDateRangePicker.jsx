import { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toYmd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShort(ymd) {
  if (!ymd) return '';
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

export default function SingleDateRangePicker({
  dateFrom,
  dateTo,
  onChange, // ({ from, to }) => void
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('single'); // 'single' | 'range'
  const [viewDate, setViewDate] = useState(() => new Date());
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayYmd = toYmd(new Date());

  const cells = [];
  for (let i = 0; i < firstDayOfMonth; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(toYmd(new Date(year, month, d)));
  }

  const handleDayClick = (ymd) => {
    if (mode === 'single') {
      onChange({ from: ymd, to: ymd });
      setOpen(false);
      return;
    }

    // Range mode
    if (!dateFrom || (dateFrom && dateTo && dateFrom !== dateTo) || (dateFrom && dateTo && ymd === dateFrom)) {
      onChange({ from: ymd, to: '' });
    } else if (dateFrom && !dateTo) {
      if (ymd < dateFrom) {
        onChange({ from: ymd, to: dateFrom });
      } else {
        onChange({ from: dateFrom, to: ymd });
      }
      setOpen(false);
    } else {
      onChange({ from: ymd, to: '' });
    }
  };

  const applyPreset = (type) => {
    const now = new Date();
    const end = toYmd(now);
    if (type === 'today') {
      setMode('single');
      onChange({ from: end, to: end });
      setOpen(false);
    } else if (type === '7d') {
      const startDt = new Date(now);
      startDt.setDate(now.getDate() - 6);
      setMode('range');
      onChange({ from: toYmd(startDt), to: end });
      setOpen(false);
    } else if (type === 'month') {
      const startDt = new Date(now.getFullYear(), now.getMonth(), 1);
      setMode('range');
      onChange({ from: toYmd(startDt), to: end });
      setOpen(false);
    } else if (type === 'clear') {
      onChange({ from: '', to: '' });
      setOpen(false);
    }
  };

  const displayLabel = () => {
    if (!dateFrom && !dateTo) return 'Filter Date';
    if (dateFrom && (!dateTo || dateFrom === dateTo)) return formatShort(dateFrom);
    return `${formatShort(dateFrom)} – ${formatShort(dateTo)}`;
  };

  const hasValue = Boolean(dateFrom || dateTo);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <div
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
          hasValue
            ? 'border-emerald bg-emerald-50/60 text-navy'
            : 'border-line bg-surface text-navy hover:border-emerald'
        }`}
        onClick={() => setOpen((o) => !o)}
      >
        <CalendarIcon className="w-3.5 h-3.5 text-emerald shrink-0" />
        <span className="whitespace-nowrap">{displayLabel()}</span>
        {hasValue && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange({ from: '', to: '' });
            }}
            title="Clear date"
            className="text-ink-muted hover:text-red-600 ml-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute right-0 xl:left-0 xl:right-auto mt-2 w-72 bg-white rounded-2xl border border-line shadow-xl p-4 z-50 space-y-3">
          {/* Mode Switch */}
          <div className="grid grid-cols-2 rounded-xl bg-surface border border-line p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => {
                setMode('single');
                if (dateFrom) onChange({ from: dateFrom, to: dateFrom });
              }}
              className={`py-1.5 rounded-lg transition-colors ${
                mode === 'single' ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'
              }`}
            >
              Single Date
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('range');
                if (dateFrom && dateTo && dateFrom === dateTo) {
                  onChange({ from: dateFrom, to: '' });
                }
              }}
              className={`py-1.5 rounded-lg transition-colors ${
                mode === 'range' ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'
              }`}
            >
              Date Range
            </button>
          </div>

          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              className="p-1.5 rounded-lg hover:bg-surface text-navy"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-navy">
              {viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </span>
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              className="p-1.5 rounded-lg hover:bg-surface text-navy"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-ink-muted">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {cells.map((ymd, idx) => {
              if (!ymd) return <span key={`empty-${idx}`} />;
              const dayNum = Number(ymd.slice(-2));
              const isStart = ymd === dateFrom;
              const isEnd = ymd === dateTo;
              const isSelected = isStart || isEnd;
              const inRange =
                dateFrom && dateTo && ymd > dateFrom && ymd < dateTo;
              const isToday = ymd === todayYmd;

              return (
                <button
                  key={ymd}
                  type="button"
                  onClick={() => handleDayClick(ymd)}
                  className={`h-8 rounded-lg font-semibold transition-colors ${
                    isSelected
                      ? 'bg-emerald text-white shadow-sm'
                      : inRange
                      ? 'bg-emerald-50 text-emerald'
                      : isToday
                      ? 'border border-navy/40 text-navy hover:bg-surface'
                      : 'text-navy hover:bg-surface'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {mode === 'range' && dateFrom && !dateTo && (
            <p className="text-[11px] text-emerald font-semibold text-center">
              Select end date ({formatShort(dateFrom)} &rarr; ...)
            </p>
          )}

          {/* Quick Presets */}
          <div className="pt-2 border-t border-line flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-semibold">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset('today')}
                className="px-2 py-1 rounded-md bg-surface hover:bg-navy-50 text-navy"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => applyPreset('7d')}
                className="px-2 py-1 rounded-md bg-surface hover:bg-navy-50 text-navy"
              >
                7 Days
              </button>
              <button
                type="button"
                onClick={() => applyPreset('month')}
                className="px-2 py-1 rounded-md bg-surface hover:bg-navy-50 text-navy"
              >
                This Month
              </button>
            </div>
            {hasValue && (
              <button
                type="button"
                onClick={() => applyPreset('clear')}
                className="px-2 py-1 rounded-md text-red-600 hover:bg-red-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
