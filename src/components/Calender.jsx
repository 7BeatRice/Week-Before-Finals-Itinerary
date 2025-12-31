import Event from "./Event";
const Calender = () =>{
    return(
        <div className ="Calender">
          <table>
            <thead>
                <tr>
                <th>  </th>
                <th> Sunday </th>
                <th> Monday </th>
                <th> Tuesday </th>
                <th> Wednesday </th>
                <th> Thursday </th>
                <th> Friday </th>
                <th> Saturday </th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="time">8am</td>
                     <Event event="Time with God ✝" color="Blue"/>
                     <Event event="Time with God ✝" color="Blue"/>
                     <Event event="Time with God ✝" color="Blue"/>
                     <Event event="Time with God ✝" color="Blue"/>
                     <Event event="Time with God ✝" color="Blue"/>
                     <Event event="Time with God ✝" color="Blue"/>
                     <Event event="Time with God ✝" color="Blue"/>
                                        
                </tr>
                 <tr>
                    <td className="time">9am</td>
                    <Event event="Church ✝" color="Blue"/>
                    <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Practice Exam"/>
                </tr>
                 <tr>
                    <td className="time">10am</td>
                   <Event event="Church ✝" color="Blue"/>
                  <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Review"/>
                   <Event event="Operating System 🖥️" color="Red" details="Practice Exam"/>
                </tr>
                 <tr>
                    <td className="time">11am</td>
                    <td></td>
                    <Event event="Matrices 🔢" color="Purple" details="Review"/>
                    <Event event="Matrices 🔢" color="Purple" details="Review"/>
                    <Event event="Matrices 🔢" color="Purple" details="Review"/>
                    <Event event="Matrices 🔢" color="Purple"details="Review"/>
                    <Event event="Matrices 🔢" color="Purple" details="Review"/>
                    <Event event="Matrices 🔢" color="Purple" details="Practice Exam"/>

                </tr>
                 <tr>
                    <td className="time">12pm</td>
                    <td></td>
                   <Event event="Matrices 🔢" color="Purple" details="Review/Test Knowledge"/>
                    <Event event="Matrices 🔢" color="Purple" details="Review/Test Knowledge"/>
                    <Event event="Matrices 🔢" color="Purple" details="Review/Test Knowledge"/>
                    <Event event="Matrices 🔢" color="Purple"details="Test Knowledge"/>
                    <Event event="Matrices 🔢" color="Purple" details="Test Knowledge"/>
                    <Event event="Matrices 🔢" color="Purple" details="Practice Exam"/>
                </tr>
                 <tr>
                    <td className="time">1pm</td>
                    <Event event="Rest  (っ˕ -｡)ᶻ 𝗓 𐰁" color="Offwhite"/>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
                 <tr>
                    <td className="time">2pm</td>
                    <Event event="Operating System 🖥️" color="Red" details="Review"/>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    
                </tr>
                 <tr>
                    <td className="time">3pm</td>
                    <Event event="Operating System 🖥️" color="Red" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Practice Exam"/>
                </tr>
                 <tr>
                    <td className="time">4pm</td>
                    <Event event="Operating System 🖥️" color="Red" details="Review"/>
                     <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Practice Exam"/>
                </tr>
                 <tr>
                    <td className="time">5pm</td>
                   <Event event="Matrices 🔢" color="Purple" details="Review"/>
                   <Event event="Geology 🌋" color="Green" details="Review/Test Knowledge"/>
                    <Event event="Geology 🌋" color="Green" details="Review/Test Knowledge"/>
                    <Event event="Geology 🌋" color="Green" details="Review/Test Knowledge"/>
                    <Event event="Geology 🌋" color="Green" details="Review/Test Knowledge"/>
                    <Event event="Geology 🌋" color="Green" details="Review/Test Knowledge"/>
                    <Event event="Geology 🌋" color="Green" details="Practice Exam"/>
                    
                </tr>
                 <tr>
                    <td className="time">6pm</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
                 <tr>
                    <td className="time">7pm</td>
                    <Event event="Mobile Development 📱" color="Silver" details="Review"/>
                    <Event event="Operating System 🖥️" color="Red" details="Test Knowledge"/>
                   <Event event="Operating System 🖥️" color="Red" details="Test Knowledge"/>
                   <Event event="Operating System 🖥️" color="Red" details="Test Knowledge"/>
                   <Event event="Operating System 🖥️" color="Red" details="Test Knowledge"/>
                   <Event event="Operating System 🖥️" color="Red" details="Test Knowledge"/>
                   <Event event="Operating System 🖥️" color="Red" details="Practice Exam"/>
              
                </tr>
                 <tr>
                    <td className="time">8pm</td>
                    <Event event="Geology 🌋" color="Green" details="Review"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Test Knowledge"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Test Knowledge"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Test Knowledge"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Test Knowledge"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Test Knowledge"/>
                    <Event event="Mobile Development 📱" color="Silver" details="Practice Exam"/>
                   
                </tr>
                 <tr>
                    <td className="time">9pm</td>
                    <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink" details="tea, stretch, and a book"/>
                    <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink" details="tea, stretch, and a book"/>
                    <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink"details="tea, stretch, and a book"/>
                    <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink" details="tea, stretch, and a book"/>
                     <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink" details="tea, stretch, and a book"/>
                     <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink" details="tea, stretch, and a book"/>
                      <Event event="Bedtime Routine 🪞🧖🏻‍♀️🫧🧴" color="Pink" details="tea, stretch, and a book"/> 

                    
                </tr>
                
                
                
                
            </tbody>
          </table>
        </div>
    )
}
export default Calender;