"use client";

import { useMemo } from 'react';
import { useAdvocates } from '../hooks/useAdvocates';
import { SearchFilters } from '../components/SearchFilters';
import { AdvocateCard } from '../components/AdvocateCard';
import { LoadingState, ErrorState, EmptyState } from '../components/LoadingState';

export default function Home() {
  const {
    advocates,
    filteredAdvocates,
    loading,
    error,
    searchFilters,
    sortOption,
    updateSearchFilters,
    updateSortOption,
    refetch
  } = useAdvocates();

  // Extract unique values for filter dropdowns
  const filterOptions = useMemo(() => {
    const cities = Array.from(new Set(advocates.map(a => a.city))).sort();
    const degrees = Array.from(new Set(advocates.map(a => a.degree))).sort();
    const specialties = Array.from(
      new Set(advocates.flatMap(a => a.specialties))
    ).sort();

    return { cities, degrees, specialties };
  }, [advocates]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Solace Advocates</h1>
            <p className="text-xl text-gray-600">Find the right mental health advocate for you</p>
          </div>
          <LoadingState />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Solace Advocates</h1>
            <p className="text-xl text-gray-600">Find the right mental health advocate for you</p>
          </div>
          <ErrorState error={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Solace Advocates</h1>
          <p className="text-xl text-gray-600">Find the right mental health advocate for you</p>
        </div>

        {/* Search and Filters */}
        <SearchFilters
          filters={searchFilters}
          sortOption={sortOption}
          onFiltersChange={updateSearchFilters}
          onSortChange={updateSortOption}
          availableCities={filterOptions.cities}
          availableDegrees={filterOptions.degrees}
          availableSpecialties={filterOptions.specialties}
          resultCount={filteredAdvocates.length}
        />

        {/* Results */}
        {filteredAdvocates.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAdvocates.map((advocate, index) => (
              <AdvocateCard key={advocate.id || index} advocate={advocate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
