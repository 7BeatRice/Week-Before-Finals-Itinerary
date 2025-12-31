import './App.css';
import Calender from './components/Calender';

const App = () =>{
  return(
  <div className = "App">
    <h1>Week Before Finals Itinerary</h1>
    <h2>Final's Week can be extremely stressful: <br></br> Here's an example timetable that balance studying and rest(blank space)</h2>
    <Calender/>
  </div>
  )
}
export default App