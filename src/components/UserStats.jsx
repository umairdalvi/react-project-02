const UserStats = ({ repos, followers, following }) => {
    return (
        <div className="user-stats">
            <p className="stat-group">
                <span className="stat-value">{repos.toLocaleString()}</span>
                <span className="stat-label">Repos</span>
            </p>
            <p className="stat-group">
                <span className="stat-value">{followers.toLocaleString()}</span>
                <span className="stat-label">Followers</span>
            </p>
            <p className="stat-group">
                <span className="stat-value">{following.toLocaleString()}</span>
                <span className="stat-label">Following</span>
            </p>
        </div>
    )
}

export default UserStats