'use client';

import { FilterOptions } from '@/lib/types';
import { useState, useEffect } from 'react';

interface FilterPanelProps {
  filterOptions: any;
  onFilterChange: (filters: FilterOptions) => void;
  activeFilters: FilterOptions;
}

export function FilterPanel({ filterOptions, onFilterChange, activeFilters }: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(activeFilters);
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (key: keyof FilterOptions, values: string[]) => {
    const newFilters = { ...localFilters, [key]: values };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    setLocalFilters({});
    onFilterChange({});
  };

  const activeFilterCount = Object.values(localFilters).filter(v => v && v.length > 0).length;

  if (!filterOptions) return null;

  return (
    <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
      <div className="px-6 py-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left"
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-zinc-600 dark:text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Filters</span>
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-medium bg-indigo-600 text-white rounded-full">
                {activeFilterCount}
              </span>
            )}
          </div>
          <svg 
            className={`w-5 h-5 text-zinc-600 dark:text-zinc-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <FilterSelect
              label="End Year"
              options={filterOptions.endYear || []}
              selected={localFilters.endYear || []}
              onChange={(values) => handleFilterChange('endYear', values)}
            />
            
            <FilterSelect
              label="Topics"
              options={filterOptions.topics || []}
              selected={localFilters.topics || []}
              onChange={(values) => handleFilterChange('topics', values)}
              searchable
            />
            
            <FilterSelect
              label="Sector"
              options={filterOptions.sector || []}
              selected={localFilters.sector || []}
              onChange={(values) => handleFilterChange('sector', values)}
            />
            
            <FilterSelect
              label="Region"
              options={filterOptions.region || []}
              selected={localFilters.region || []}
              onChange={(values) => handleFilterChange('region', values)}
            />
            
            <FilterSelect
              label="PEST"
              options={filterOptions.pestle || []}
              selected={localFilters.pestle || []}
              onChange={(values) => handleFilterChange('pestle', values)}
            />
            
            <FilterSelect
              label="Source"
              options={filterOptions.source || []}
              selected={localFilters.source || []}
              onChange={(values) => handleFilterChange('source', values)}
              searchable
            />
            
            <FilterSelect
              label="Country"
              options={filterOptions.country || []}
              selected={localFilters.country || []}
              onChange={(values) => handleFilterChange('country', values)}
              searchable
            />
            
            <FilterSelect
              label="City"
              options={filterOptions.city || []}
              selected={localFilters.city || []}
              onChange={(values) => handleFilterChange('city', values)}
              searchable
            />

            <div className="flex items-end">
              <button
                onClick={handleReset}
                className="w-full px-4 py-2 text-sm font-medium text-white bg-zinc-600 hover:bg-zinc-700 rounded-lg transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface FilterSelectProps {
  label: string;
  options: (string | number)[];
  selected: (string | number)[];
  onChange: (values: string[]) => void;
  searchable?: boolean;
}

function FilterSelect({ label, options, selected, onChange, searchable = false }: FilterSelectProps) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredOptions = searchable
    ? options.filter(opt => String(opt).toLowerCase().includes(search.toLowerCase()))
    : options;

  const handleToggle = (value: string | number) => {
    const strValue = String(value);
    const newSelected = selected.includes(strValue)
      ? selected.filter(v => v !== strValue)
      : [...selected, strValue];
    onChange(newSelected as string[]);
  };

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
        {label}
      </label>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-3 py-2 text-left bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <span className="text-zinc-900 dark:text-zinc-100">
            {selected.length > 0 ? `${selected.length} selected` : 'Select...'}
          </span>
        </button>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <div className="absolute z-20 mt-1 w-full max-h-60 overflow-auto bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg shadow-lg">
              {searchable && (
                <div className="p-2 border-b border-zinc-200 dark:border-zinc-700">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full px-3 py-1.5 text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )}
              
              <div className="p-2">
                {filteredOptions.length === 0 ? (
                  <p className="text-sm text-zinc-500 text-center py-2">No options</p>
                ) : (
                  filteredOptions.map((option) => (
                    <label
                      key={String(option)}
                      className="flex items-center gap-2 px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selected.includes(String(option))}
                        onChange={() => handleToggle(option)}
                        className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-sm text-zinc-900 dark:text-zinc-100">{option}</span>
                    </label>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
