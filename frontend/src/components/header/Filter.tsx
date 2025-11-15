import React from 'react';

export type FilterOption = 'all' | 'available' | 'unavailable';

interface FilterDropdownProps {
  selectedFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

const Filter: React.FC<FilterDropdownProps> = ({ selectedFilter, onFilterChange }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
      <select
        id="filter"
        value={selectedFilter}
        onChange={(e) => onFilterChange(e.target.value as FilterOption)}
        className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base  font-semibold border border-gray-300 rounded-md cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="all">All Books</option>
        <option value="available">Available</option>
        <option value="unavailable">Not Available</option>
      </select>
    </div>
  );
};

export default Filter;