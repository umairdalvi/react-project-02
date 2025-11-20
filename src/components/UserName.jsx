const UserName = ({ name, githubUsername }) => {
    return (
        <div className="name-wrapper">
            <p className="name">{name}</p>
            <p className="user-name">@{githubUsername}</p>
        </div>
    )
}

export default UserName