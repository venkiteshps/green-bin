
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Landing from './Pages/Landing'
import Form from './Form'
import Preview from './Pages/Preview'
import { useState } from 'react'

function App() {

  // state for storing data
  const[userDetails,setUserDetails]=useState(
    {
      fullname:"",
      number:"",
      address:"",
      eWaste:"",
      plastic:"",
      paper:"",
      date:""

    }
  )

  return (
    <>
      {/* <Header /> */}
      <Routes>
        <Route path='' element={<Landing/>}/>
        <Route path='form' element={<Form userDetails={userDetails} setUserDetails={setUserDetails}/>}/>
        <Route path='preview' element={<Preview userDetails={userDetails} setUserDetails={setUserDetails}/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
