import React from 'react';

const FilterToggle = ({ title, children }) => (
  <details open>
    <summary className="filter-toggle">
      {title}
    </summary>
    <div className="filter-options">
      {children}
    </div>
  </details>
);

const Filters = ({ categories, onFilterChange, activeFilters }) => {
  return (
    <div className="filters">
      <FilterToggle title="CATEGORIES">
        {categories.map(category => (
          <div key={category} className="filter-option">
            <input
              type="checkbox"
              id={category}
              value={category}
              checked={activeFilters.categories.includes(category)}
              onChange={() => onFilterChange('categories', category)}
            />
            <label htmlFor={category}>{category}</label>
          </div>
        ))}
      </FilterToggle>

      {/* You can add more filter sections here following the same pattern */}
      {/* <FilterToggle title="PRICE"> ... </FilterToggle> */}
    </div>
  );
};

export default Filters;