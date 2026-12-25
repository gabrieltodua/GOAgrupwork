// imports
import { useEffect, useState } from 'react'
import './App.css'
import mole from './assets/mole.png'
import logo from './assets/logo.png'
import black from './assets/black.png'
import music from './assets/Whac-A-Mole (iOS, 2009) Soundtrack - In-Game 1.mp3'
import Soundhammer from './assets/cartoon-hammer-hit-sound.mp3'

const background_music = new Audio(music)
background_music.volume = 0.1
background_music.loop = true
function App() {
  // imgs
  const [photo1, setPhoto1] = useState(black);
  const [photo2, setPhoto2] = useState(black);
  const [photo3, setPhoto3] = useState(black);
  const [photo4, setPhoto4] = useState(black);
  const [photo5, setPhoto5] = useState(black);
  const [photo6, setPhoto6] = useState(black);
  const [photo7, setPhoto7] = useState(black);
  const [photo8, setPhoto8] = useState(black);
  const [photo9, setPhoto9] = useState(black);
  const [photo10, setPhoto10] = useState(black);
  const [photo11, setPhoto11] = useState(black);
  const [photo12, setPhoto12] = useState(black);
  const [photo13, setPhoto13] = useState(black);
  const [photo14, setPhoto14] = useState(black);
  const [photo15, setPhoto15] = useState(black);
  const [photo16, setPhoto16] = useState(black);
  const [photo17, setPhoto17] = useState(black);
  const [photo18, setPhoto18] = useState(black);
  
  // stats and other
  const [Score,SetScore] = useState(0)
  const [Bvolume,SetBvolume] = useState(true)

  function PlaySoundB() {
    if(Bvolume === true) {
      background_music.play()
      SetBvolume(false)
    }
    if(Bvolume === false) {
      background_music.pause()
      background_music.currentTime = 0
      SetBvolume(true)
    }
  }
  const [Started,SetStarted] = useState(false)


  function Check({ target }) {
    if (target.getAttribute('src') === mole) {
      SetScore(prev => prev += 1)
      setPhoto1(black)
      setPhoto2(black)
      setPhoto3(black)
      setPhoto4(black)
      setPhoto5(black)
      setPhoto6(black)
      setPhoto7(black)
      setPhoto8(black)
      setPhoto9(black)
      setPhoto10(black)
      setPhoto11(black)
      setPhoto12(black)
      setPhoto13(black)
      setPhoto14(black)
      setPhoto15(black)
      setPhoto16(black)
      setPhoto17(black)
      setPhoto18(black)
    }
    else {
      return
    }
  }

  // useeffect 
  useEffect(() => {
    if(!Started){
      setPhoto1(black)
      setPhoto2(black)
      setPhoto3(black)
      setPhoto4(black)
      setPhoto5(black)
      setPhoto6(black)
      setPhoto7(black)
      setPhoto8(black)
      setPhoto9(black)
      setPhoto10(black)
      setPhoto11(black)
      setPhoto12(black)
      setPhoto13(black)
      setPhoto14(black)
      setPhoto15(black)
      setPhoto16(black)
      setPhoto17(black)
      setPhoto18(black)
      if (Score !== 0) {
        alert(`Congratulations! \n Your Score Is : ${Score}`)
        SetScore(0)
      }
      return
    }
    var time = Math.floor(Math.random() * 1) + 1
    let intervalid = setInterval(() => {
      time = Math.floor(Math.random() * 2) + 1
      let random = Math.floor(Math.random() * 18);
      if (random === 0) {
        setPhoto1(mole)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 1) {
        setPhoto1(black)
        setPhoto2(mole)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 2) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(mole)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 3) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(mole)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 4) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(mole)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 5) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(mole)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 6) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(mole)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 7) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(mole)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 8) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(mole)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 9) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(mole)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 10) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(mole)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 11) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(mole)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 12) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(mole)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 13) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(mole)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 14) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(mole)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 15) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(mole)
        setPhoto17(black)
        setPhoto18(black)
      }
      if (random === 16) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(mole)
        setPhoto18(black)
      }
      if (random === 17) {
        setPhoto1(black)
        setPhoto2(black)
        setPhoto3(black)
        setPhoto4(black)
        setPhoto5(black)
        setPhoto6(black)
        setPhoto7(black)
        setPhoto8(black)
        setPhoto9(black)
        setPhoto10(black)
        setPhoto11(black)
        setPhoto12(black)
        setPhoto13(black)
        setPhoto14(black)
        setPhoto15(black)
        setPhoto16(black)
        setPhoto17(black)
        setPhoto18(mole)
      }
    }, time * 1000);
    return () => {clearInterval(intervalid)}
  }, [Started])

  useEffect(() => {
    const SoundPlay = () => {
      let hammer = new Audio(Soundhammer)
      hammer.volume = 0.4
      hammer.play()
    }
    document.addEventListener("click",SoundPlay)
    
    return () => document.removeEventListener("click",SoundPlay)
  },[])


  return (
    <>
      <div className='header'>
        <div className='heler2'>
            <img src={logo} className='logo'/>
        </div>
        <div className='helper1'>
          <h1 className='name'>Whack-A-Mole</h1>
        </div>
      </div>
      <div className='helper3'>
        <h2>{`Score : ${Score}`}</h2>
        <button onClick={() => {SetStarted(prev => prev === true ? false : true)}}>{Started ? "Stop The Game" : "Start The Game"}</button>
        <button onClick={PlaySoundB} >{Bvolume ? "Background Music Off" : "Background Music Onn"}</button>
      </div>
      <div className='main'>
        <img src={photo1} className='img1'onClick={Check}/>
        <img src={photo2} className='img2'onClick={Check}/>
        <img src={photo3} className='img3'onClick={Check}/>
        <img src={photo4} className='img4'onClick={Check}/>
        <img src={photo5} className='img5'onClick={Check}/>
        <img src={photo6} className='img6'onClick={Check}/>
        <img src={photo7} className='img7'onClick={Check}/>
        <img src={photo8} className='img8'onClick={Check}/>
        <img src={photo9} className='img9'onClick={Check}/>
        <img src={photo10} className='img10'onClick={Check}/>
        <img src={photo11} className='img11'onClick={Check}/>
        <img src={photo12} className='img12'onClick={Check}/>
        <img src={photo13} className='img13'onClick={Check}/>
        <img src={photo14} className='img14'onClick={Check}/>
        <img src={photo15} className='img15'onClick={Check}/>
        <img src={photo16} className='img16'onClick={Check}/>
        <img src={photo17} className='img17'onClick={Check}/>
        <img src={photo18} className='img18'onClick={Check}/>
      </div>
    </>
  )
}

export default App