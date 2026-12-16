import { useState, useRef } from 'react'
import './App.css'
import { Task01_FocusInput } from './assets/Ref/ButtonFocus.jsx'
import { Task02_ScrollToBlock } from './assets/Ref/Scroll.jsx'
import { Task03_ReadInputValue } from './assets/Ref/Input.jsx'
import { Task08_IgnoreRepeatedClick } from './assets/Ref/OneClick.jsx'
import TaskforTitle from './assets/UseEffect/Title.jsx'
import Timer from './assets/UseEffect/Timer.jsx'



function App() {


  return (
    <>
      <Task01_FocusInput/>

      <Task02_ScrollToBlock/>

      <Task03_ReadInputValue/>

      <Task08_IgnoreRepeatedClick/>

      <TaskforTitle/>

      <Timer/>

    </>
  )
}

export default App
