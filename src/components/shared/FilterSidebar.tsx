import React from 'react';
import { SearchNormal1 as Search } from 'iconsax-react';

export type FilterOption = {
  value: string;
  label: string;
  count?: number;
};

type FilterSidebarProps = {
  /** Sidebar heading, e.g. «فیلترها». */
  title: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  categoryLabel: string;
  allLabel: string;
  categories: FilterOption[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  /** Page-specific filter sections (featured toggle, tags, …). */
  children?: React.ReactNode;
  countLocale?: string;
  hasActiveFilters: boolean;
  onClear: () => void;
  clearLabel: string;
};

/**
 * Sticky filter rail for catalog listing pages (articles, products).
 * On narrow screens it stacks above the results grid as a plain card.
 */
export function FilterSidebar({
  title,
  searchLabel,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  categoryLabel,
  allLabel,
  categories,
  selectedCategory,
  onCategoryChange,
  children,
  countLocale = 'fa-IR',
  hasActiveFilters,
  onClear,
  clearLabel,
}: FilterSidebarProps) {
  const optionClass = (active: boolean) =>
    `flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-sm transition-colors ${
      active
        ? 'bg-[var(--accent-soft)] font-bold text-[var(--accent)]'
        : 'text-[var(--text-primary)] hover:bg-[var(--bg-soft)]'
    }`;

  return (
    <aside aria-label={title} className="ds-card self-start p-5 sm:p-6 lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-extrabold text-[var(--text-primary)]">{title}</h2>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-bold text-[var(--accent)] hover:underline"
          >
            {clearLabel}
          </button>
        ) : null}
      </div>

      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute start-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchLabel}
          className="ds-field ds-field--search min-h-[44px] py-2.5 ps-10 text-xs sm:text-sm"
        />
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{categoryLabel}</h3>
        <div className="mt-2.5 space-y-1" role="group" aria-label={categoryLabel}>
          <button
            type="button"
            onClick={() => onCategoryChange('')}
            aria-pressed={selectedCategory === ''}
            className={optionClass(selectedCategory === '')}
          >
            <span>{allLabel}</span>
          </button>
          {categories.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onCategoryChange(option.value)}
              aria-pressed={selectedCategory === option.value}
              className={optionClass(selectedCategory === option.value)}
            >
              <span>{option.label}</span>
              {typeof option.count === 'number' ? (
                <span className="text-xs text-[var(--text-muted)]">{option.count.toLocaleString(countLocale)}</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {children}
    </aside>
  );
}
