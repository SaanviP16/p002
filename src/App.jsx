import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(){
    super();
    this.state={data: {
      name:"Saanvi",
      role:"developer",
      bio:"software architect&minimalist.Exploring the intersection of performance and design",
      status:[{label:"Posts",value:"67"},
        {label:"Followers",value:"1M"},
        {label:"Following",value:"546"}]
    }};
  }//intializing the state(state)
    //{}-->dictionary(has value and key) ()-->function []-->array
  
  render() {
    const {data}=this.state;//can also use let .const cannot be changed let can.
    const BASEURL=import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
           <img src={BASEURL+"user (1).png"} alt=''/>
        <div className='info'>
          <legend className="name">{data.name}</legend> 
           <legend className="role">{data.role}</legend>
           <legend className="bio">{data.bio}</legend>
           <button className="follow">Follow</button>
           <button className="message">Message</button>
        </div>
        
        </div>
        <div className='status'>
          {data.status.map((d)=>(
            <div className='info'>
              <legend className='value'>{d.value}</legend>
              <legend className='label'>{d.label.toUpperCase()}</legend>
            </div>
          ))}
            <div>

            </div>
          

 
        </div>
      </div>
    );
  }
}/* legened is used to display text,can also use span*/

export default App;
