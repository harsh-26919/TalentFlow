import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { Search, Filter, X, Calendar as CalendarIcon, SlidersHorizontal } from 'lucide-react';

interface FilterOption {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'date-range' | 'text';
  options?: Array<{ value: string; label: string }>;
}

interface SearchAndFiltersProps {
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters: FilterOption[];
  activeFilters: Record<string, any>;
  onFilterChange: (key: string, value: any) => void;
  onClearFilters: () => void;
  showAdvancedFilters?: boolean;
  onToggleAdvancedFilters?: () => void;
}

export function SearchAndFilters({
  searchPlaceholder = "Search...",
  searchValue,
  onSearchChange,
  filters,
  activeFilters,
  onFilterChange,
  onClearFilters,
  showAdvancedFilters = false,
  onToggleAdvancedFilters,
}: SearchAndFiltersProps) {
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});

  const activeFilterCount = Object.keys(activeFilters).filter(key => 
    activeFilters[key] && 
    (Array.isArray(activeFilters[key]) ? activeFilters[key].length > 0 : true)
  ).length;

  const handleClearFilter = (key: string) => {
    onFilterChange(key, '');
  };

  const renderFilter = (filter: FilterOption) => {
    switch (filter.type) {
      case 'select':
        return (
          <Select
            key={filter.key}
            value={activeFilters[filter.key] || 'all'}
            onValueChange={(value) => onFilterChange(filter.key, value === 'all' ? '' : value)}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder={filter.label} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All {filter.label}</SelectItem>
              {filter.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'multiselect':
        return (
          <Popover key={filter.key}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-48 justify-start">
                <Filter className="mr-2 h-4 w-4" />
                {filter.label}
                {activeFilters[filter.key]?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFilters[filter.key].length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64">
              <div className="space-y-2">
                {filter.options?.map((option) => (
                  <label key={option.value} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={activeFilters[filter.key]?.includes(option.value) || false}
                      onChange={(e) => {
                        const current = activeFilters[filter.key] || [];
                        const updated = e.target.checked
                          ? [...current, option.value]
                          : current.filter((v: string) => v !== option.value);
                        onFilterChange(filter.key, updated);
                      }}
                      className="rounded border-gray-300"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        );

      case 'date-range':
        return (
          <Popover key={filter.key}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-48 justify-start">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {activeFilters[filter.key] ? 'Date Selected' : filter.label}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="range"
                selected={dateRange}
                onSelect={(range) => {
                  setDateRange(range || {});
                  onFilterChange(filter.key, range);
                }}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Main search and filter row */}
      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Primary Filters */}
        <div className="flex items-center space-x-2">
          {filters.slice(0, 2).map(renderFilter)}
        </div>

        {/* Advanced Filters Toggle */}
        {filters.length > 2 && onToggleAdvancedFilters && (
          <Button
            variant="outline"
            onClick={onToggleAdvancedFilters}
            className="flex items-center space-x-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>More Filters</span>
            {activeFilterCount > 0 && (
              <Badge variant="secondary">{activeFilterCount}</Badge>
            )}
          </Button>
        )}

        {/* Clear All Filters */}
        {activeFilterCount > 0 && (
          <Button variant="ghost" onClick={onClearFilters} className="text-muted-foreground">
            Clear All
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvancedFilters && filters.length > 2 && (
        <div className="flex flex-wrap gap-2 p-4 bg-muted/30 rounded-lg">
          {filters.slice(2).map(renderFilter)}
        </div>
      )}

      {/* Active Filter Tags */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(activeFilters).map(([key, value]) => {
            if (!value || (Array.isArray(value) && value.length === 0)) return null;
            
            const filter = filters.find(f => f.key === key);
            if (!filter) return null;

            if (Array.isArray(value)) {
              return value.map((v) => {
                const option = filter.options?.find(opt => opt.value === v);
                return (
                  <Badge key={`${key}-${v}`} variant="secondary" className="flex items-center space-x-1">
                    <span>{filter.label}: {option?.label || v}</span>
                    <button
                      onClick={() => {
                        const updated = value.filter((val: string) => val !== v);
                        onFilterChange(key, updated);
                      }}
                      className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              });
            }

            const option = filter.options?.find(opt => opt.value === value);
            return (
              <Badge key={key} variant="secondary" className="flex items-center space-x-1">
                <span>{filter.label}: {option?.label || value}</span>
                <button
                  onClick={() => handleClearFilter(key)}
                  className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            );
          })}
        </div>
      )}
    </div>
  );
}