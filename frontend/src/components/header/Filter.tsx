import React from 'react';

export type FilterOption = 'all' | 'available' | 'unavailable';

interface FilterDropdownProps {
  selectedFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

const Filter: React.FC<FilterDropdownProps> = ({ selectedFilter, onFilterChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <select
        id="filter"
        value={selectedFilter}
        onChange={(e) => onFilterChange(e.target.value as FilterOption)}
        className="px-6 py-2 font-semibold border border-gray-300 rounded-md cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="all">All Books</option>
        <option value="available">Available</option>
        <option value="unavailable">Not Available</option>
      </select>
    </div>
  );
};

export default Filter;