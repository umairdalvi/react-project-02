import Button from "./Button";

const SearchBar = ({ clickHandler }) => {
  return (
    <div className="search-bar">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          clickHandler();
        }}
      >
        <input
          type="text"
          placeholder="Enter username to search"
          id="search-input"
        />
        <Button clickHandler={clickHandler} text="Search" />
      </form>
    </div>
  );
};

export default SearchBar;
