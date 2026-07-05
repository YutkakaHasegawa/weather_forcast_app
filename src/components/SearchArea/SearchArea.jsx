function SearchArea({ value, onChange, onSubmit }) {
  return (
    <form className="search-area" onSubmit={onSubmit}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="都市名を入力"
      />
      <button type="submit">検索</button>
    </form>
  );
}

export default SearchArea;
