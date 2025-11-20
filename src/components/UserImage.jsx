const UserImage = ({ url, alt }) => {
    return (
        <img className="user-image" src={url} alt={alt} />
    )
}

export default UserImage