import { useState } from 'react'
import charliPhoto from './assets/charlieselfie.jpg'
import './App.css'

type Profile = {
  name: string,
  elo: number
}

function App() {
  const maxElo = 1600;
  const sensitivity = 10;
  const [profileCounter, setProfileCounter] = useState(1);
  const [userElo, setUserElo] = useState(800);
  const [profileName, setProfileName] = useState("Charli1");
  const [profileElo, setProfileElo] = useState(Math.random()*maxElo);

  const swipeRight = (right: boolean) => {
    if (right)
    {
      const eloDiff = profileElo - userElo;
      setUserElo(userElo + eloDiff/sensitivity);
    }
    setProfileCounter(profileCounter+1);
    setProfileName("Charli" + profileCounter);
    setProfileElo(Math.random()*maxElo);
  }
 
  return (
    <>
      <div className="h-screen flex flex-col">
        <div className="h-10"></div>
        <div className="flex-1 flex">
          <div className="flex-1"></div>
            <div className="flex-1 bg-green-100">
              <div>
                Your ELO: {userElo}
              </div>

              <img src={charliPhoto}></img>
              <h1>
                {profileName}
              </h1>
              <div>
                {profileName}'s ELO: {profileElo}
              </div>

              <button 
                className="bg-red-500 py-2 px-4 rounded"
                onClick={() => {swipeRight(false)}}
                >
                Left
              </button>

              <button 
                className="bg-blue-500 py-2 px-4 rounded"
                onClick={() => {swipeRight(true)}}>
                Right
              </button>
            </div>
          <div className="flex-1"></div>
        </div>
        <div className="h-10"></div>
      </div>
    </>
  )
}

export default App
