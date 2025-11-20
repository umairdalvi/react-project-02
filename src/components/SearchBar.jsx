import Button from "./Button"

const SearchBar = ({ clickHandler }) => {

    return (
        <div className="search-bar">
            <input type="text" placeholder="Enter username to search" name="search-input" id="search-input" />
            <Button clickHandler={clickHandler} text='Search' />
        </div>
    )
}

export default SearchBar