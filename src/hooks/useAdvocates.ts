import { useState, useEffect, useCallback, useMemo } from 'react';
import { Advocate, SearchFilters, SortOption } from '../types';

interface UseAdvocatesResult {
  advocates: Advocate[];
  filteredAdvocates: Advocate[];
  loading: boolean;
  error: string | null;
  searchFilters: SearchFilters;
  sortOption: SortOption;
  updateSearchFilters: (filters: Partial<SearchFilters>) => void;
  updateSortOption: (sort: SortOption) => void;
  refetch: () => void;
}

export const useAdvocates = (): UseAdvocatesResult => {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({});
  const [sortOption, setSortOption] = useState<SortOption>({
    field: 'lastName',
    direction: 'asc'
  });

  const fetchAdvocates = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/advocates');
      if (!response.ok) {
        throw new Error('Failed to fetch advocates');
      }
      const result = await response.json();
      setAdvocates(result.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching advocates:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdvocates();
  }, [fetchAdvocates]);

  const updateSearchFilters = useCallback((filters: Partial<SearchFilters>) => {
    setSearchFilters(prev => ({ ...prev, ...filters }));
  }, []);

  const updateSortOption = useCallback((sort: SortOption) => {
    setSortOption(sort);
  }, []);

  const filteredAdvocates = useMemo(() => {
    let filtered = [...advocates];

    // Apply search query
    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase().trim();
      filtered = filtered.filter((advocate) => {
        const fullName = `${advocate.firstName} ${advocate.lastName}`.toLowerCase();
        const specialtiesString = advocate.specialties.join(' ').toLowerCase();
        
        return (
          fullName.includes(query) ||
          advocate.city.toLowerCase().includes(query) ||
          advocate.degree.toLowerCase().includes(query) ||
          specialtiesString.includes(query) ||
          advocate.yearsOfExperience.toString().includes(query)
        );
      });
    }

    // Apply city filter
    if (searchFilters.city) {
      filtered = filtered.filter(advocate => 
        advocate.city.toLowerCase().includes(searchFilters.city!.toLowerCase())
      );
    }

    // Apply degree filter
    if (searchFilters.degree) {
      filtered = filtered.filter(advocate => 
        advocate.degree === searchFilters.degree
      );
    }

    // Apply specialty filter
    if (searchFilters.specialties && searchFilters.specialties.length > 0) {
      filtered = filtered.filter(advocate =>
        searchFilters.specialties!.some(specialty =>
          advocate.specialties.some(advocateSpecialty =>
            advocateSpecialty.toLowerCase().includes(specialty.toLowerCase())
          )
        )
      );
    }

    // Apply experience range filter
    if (searchFilters.minExperience !== undefined) {
      filtered = filtered.filter(advocate => 
        advocate.yearsOfExperience >= searchFilters.minExperience!
      );
    }

    if (searchFilters.maxExperience !== undefined) {
      filtered = filtered.filter(advocate => 
        advocate.yearsOfExperience <= searchFilters.maxExperience!
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortOption.field];
      const bValue = b[sortOption.field];
      
      if (aValue === undefined || bValue === undefined) return 0;
      
      let comparison = 0;
      if (aValue < bValue) comparison = -1;
      if (aValue > bValue) comparison = 1;
      
      return sortOption.direction === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [advocates, searchFilters, sortOption]);

  return {
    advocates,
    filteredAdvocates,
    loading,
    error,
    searchFilters,
    sortOption,
    updateSearchFilters,
    updateSortOption,
    refetch: fetchAdvocates
  };
};
