import { useEffect, useState } from 'react'
import Header from './assets/Components/Header'
import StudentCard from './assets/Components/StudentCard'
import Footer from './assets/Components/Footer'
import profilePic from './assets/profilePic.jpg'
import './App.css'

function App() {
  const [fullName] = useState('Charnasse Moatlhodi')
  const [studentNumber] = useState('225064314')
  const [qualification] = useState('Diploma Business Information Technology')
  const [likes, setLikes] = useState(0)

  useEffect(() => {
    if (likes > 0) {
      console.log('Profile liked.')
    }
  }, [likes])

  const handleLike = () => {
    setLikes((currentLikes) => currentLikes + 1)
  }

  return (
    <div>
      <Header />
      <main className="main-content">
        <StudentCard
          fullName={fullName}
          studentNumber={studentNumber}
          qualification={qualification}
          photoUrl={profilePic}
          likes={likes}
          onLike={handleLike}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App