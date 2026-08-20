function FilterPanel({ category, setCategory }) {

  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >

      <option value="all">
        All Categories
      </option>

      <option value="men's clothing">
        Men's Clothing
      </option>

      <option value="women's clothing">
        Women's Clothing
      </option>

      <option value="jewelery">
        Jewelry
      </option>

      <option value="electronics">
        Electronics
      </option>

    </select>
  );
}

export default FilterPanel;