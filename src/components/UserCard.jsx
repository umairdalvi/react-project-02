import StatPill from "./StatPill"
import UserBio from "./UserBio"
import UserImage from "./UserImage"
import UserName from "./UserName"
import UserStats from "./UserStats"

const UserCard = ({
    name,
    githubUserName,
    githubProfileImgUrl,
    bio,
    repos,
    followers,
    following,
    company,
    location

}) => {
    return (
        <div className="user-card" id="user-card">
            <UserImage url={githubProfileImgUrl} alt={name} />
            <div className="user-card-text">
                <div className="card-top">
                    <UserName name={name} githubUsername={githubUserName} />
                    <div className="top-stats">
                        <StatPill
                            icon={<i className="ri-briefcase-line"></i>}
                            stat={company}
                        />
                        <StatPill
                            icon={<i className="ri-map-pin-2-line"></i>}
                            stat={location}
                        />
                    </div>
                </div>
                <UserBio bio={bio} />
                <UserStats repos={repos} followers={followers} following={following} />
            </div>
        </div>
    )
}

export default UserCard