import React, { useState } from 'react';
import { SearchFilters as SearchFiltersType, SortOption } from '../types';
import { useDebounce } from '../hooks/useDebounce';

interface SearchFiltersProps {
  filters: SearchFiltersType;
  sortOption: SortOption;
  onFiltersChange: (filters: Partial<SearchFiltersType>) => void;
  onSortChange: (sort: SortOption) => void;
  availableCities: string[];
  availableDegrees: string[];
  availableSpecialties: string[];
  resultCount: number;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  sortOption,
  onFiltersChange,
  onSortChange,
  availableCities,
  availableDegrees,
  resultCount
}) => {
  const [searchQuery, setSearchQuery] = useState(filters.query || '');
  const [showFilters, setShowFilters] = useState(false);
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  React.useEffect(() => {
    onFiltersChange({ query: debouncedSearch });
  }, [debouncedSearch, onFiltersChange]);

  const handleReset = () => {
    setSearchQuery('');
    onFiltersChange({
      query: '',
      city: '',
      degree: '',
      minExperience: undefined,
      maxExperience: undefined
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search advocates by name, city, degree, or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="text-sm text-gray-600">
          {resultCount} advocate{resultCount !== 1 ? 's' : ''} found
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
          >
            {showFilters ? 'Hide' : 'Show'} Filters
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded-md"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Sort by:</label>
        <div className="flex space-x-2">
          <select
            value={sortOption.field}
            onChange={(e) => onSortChange({ ...sortOption, field: e.target.value as any })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="lastName">Last Name</option>
            <option value="firstName">First Name</option>
            <option value="city">City</option>
            <option value="degree">Degree</option>
            <option value="yearsOfExperience">Experience</option>
          </select>
          <select
            value={sortOption.direction}
            onChange={(e) => onSortChange({ ...sortOption, direction: e.target.value as 'asc' | 'desc' })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="asc">A-Z</option>
            <option value="desc">Z-A</option>
          </select>
        </div>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <select
              value={filters.city || ''}
              onChange={(e) => onFiltersChange({ city: e.target.value || undefined })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="">All Cities</option>
              {availableCities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Degree</label>
            <select
              value={filters.degree || ''}
              onChange={(e) => onFiltersChange({ degree: e.target.value || undefined })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="">All Degrees</option>
              {availableDegrees.map(degree => (
                <option key={degree} value={degree}>{degree}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.minExperience || ''}
                onChange={(e) => onFiltersChange({ minExperience: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.maxExperience || ''}
                onChange={(e) => onFiltersChange({ maxExperience: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
