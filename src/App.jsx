
import './App.css';
import Card from './components/Card.jsx';
import Header from './components/header.jsx';
import HeroSection from './components/HeroSection.jsx';



function App() {
    

  return (
    <>
    <HeroSection/>
    <Header/>
      <h1 className="text-blue-600 dark:text-sky-400 border-2 p-4 rounded-xl ">learn to integrate tailwind</h1>
     <div className = "flex gap-4 justify-center ">
      <Card title="Buy python course"
            buttonText="join now" /> 
      <Card title="Buy nodejs course"/>   
      <Card/>
     </div>
      

      
     
    </>
  )
}

export default App;
