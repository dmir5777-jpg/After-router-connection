
import './App.css';

import About from './components/About';
import Navbar from './components/Navbar';
import Text from './components/Text'
import React , {useState} from 'react';
import Alert from './components/Alert';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";




<Router>
  <Navbar />
</Router>




// taskkill /F /IM node.exe   (for terminal kill )


function App() {
  const [mode, setMode] = useState('light')
  const [alert, setAlert] = useState(null)

  const showAlert = (message , type ) =>{
       setAlert({
        msg : message ,
        type : type 
       })
    setTimeout(() => {
      setAlert(null)
    }, 1500);
  }



  


   const toggleMode = () =>{

      if ( mode === 'light'){

        setMode('dark');

        document.body.style.backgroundColor = '#03274a';
        showAlert("Dark mode has been enabled " , "success")
        
      }
  else {

        setMode('light');
        document.body.style.backgroundColor = 'white';
         showAlert("Light mode has been enabled " , "success")
        
      }

  }
  return (
    //  <>
      
    //    {/* <Navbar  title = "Text Utils" aboutText = "About Text"/> */}
       

        
    //     <Navbar title = "Text Utils " mode = {mode}  toggleMode ={toggleMode}/>
    //     <Alert  alert = {alert} />
    //      {/* <About/> */}

    //     {/* <Navbar title = "Text Utils "/> */}
    //    <div className="container my-3">


    //       <Text  showAlert = {showAlert} heading = "Enter the text to Analyze" mode = {mode} />
    //     </div>
        
       
    //       </>

<>
<Router>

<Navbar title="Text Utils" mode={mode} toggleMode={toggleMode}/>
<Alert alert={alert} />

<div className="container my-3">

<Routes>

<Route path="/" element={
<Text showAlert={showAlert} heading="Enter the text to Analyze" mode={mode}/>
} />

<Route path="/about" element={<About mode={mode}/>} />

</Routes>

</div>

</Router>
</>

  )

}

export default App;