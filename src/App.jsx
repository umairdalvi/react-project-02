import { useEffect, useState } from 'react'
import { toPng } from 'html-to-image';
import UserCard from './components/UserCard'
import Button from './components/Button'
import SearchBar from './components/SearchBar'
import 'remixicon/fonts/remixicon.css';
import './App.css'

const App = () => {

  const [userName, setUserName] = useState('octocat');
  const [userData, setUserData] = useState({});

  console.log(userData);

  useEffect(() => {
    const fetchAPI = async () => {
      const URL = 'https://api.github.com/users/';
      const res = await fetch(`${URL}${userName}`);
      const data = await res.json();

      setUserData(data)
    }

    fetchAPI();

  }, [userName])

  const getUserName = () => {
    const name = document.getElementById('search-input').value.trim();
    if (!name) return;

    setUserName(name);
  }

  const handleImageDownload = async () => {
    const card = document.getElementById('user-card');
    if (!card) return;

    const dataUrl = await toPng(card);
    const link = document.createElement('a');
    link.download = `${userName}_github-profile.png`
    link.href = dataUrl;
    link.click();
  }

  return (
    <div className='container'>
      <div className="user-card-wrapper">
        <SearchBar clickHandler={getUserName} />
        <UserCard
          name={userData.name}
          githubUserName={userData.login}
          githubProfileUrl={userData.html_url}
          githubProfileImgUrl={userData.avatar_url}
          bio={userData.bio || 'Bio N/A'}
          repos={Number(userData.public_repos)}
          followers={Number(userData.followers)}
          following={Number(userData.following)}
          company={userData.company || 'N/A'}
          location={userData.location || 'N/A'}
        />
        <div className="buttons">
          <Button text={'View on GitHub'} url={userData.html_url} />
          <Button text={'Save Profile Card'} clickHandler={handleImageDownload} />
        </div>
      </div>
    </div>
  )

}

export default App