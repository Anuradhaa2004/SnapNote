import {useState} from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import TextForm from './Components/TextForm'
import About from './Components/About'
import Alert from './Components/Alert'
import{
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";


function App() {
  const [mode, setMode] = useState('light');  //whether dark mode is enabled or not
  const [alert, setAlert] = useState(null);   //Alert as object

  // method to show alert message
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    {
      setTimeout(() => {
        setAlert(null);
      }, 1500);
    }
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      showAlert("dark mode has been enabled", "Success");
      document.title = 'SnapNote - Dark Mode';  // changing the title of the page when dark mode is enabled
    }

    else {
      setMode('light');
      showAlert("light mode has been enabled", "Success");
      document.title = 'SnapNote - Light Mode';  // changing the title of the page when light mode is enabled
    }
  }

const changeTheme = (theme) => {
    setMode(theme);
    showAlert(`${theme} mode has been enabled`, "Success");
};

  return (

    <Router>
    <div className={mode}>   {/* we need to apply the theme class to the main parent */}

      <Navbar mode={mode} toggleMode={toggleMode} changeTheme={changeTheme} />
      <Alert alert={alert}/>
      <div className="container my-3">

      <Routes>
        <Route path="/about" element={<About mode={mode} />} />
        <Route path="/" element={<TextForm showAlert={showAlert} mode={mode} />} />
      </Routes>
      </div>
    </div>
 </Router>
  );
}

export default App;

