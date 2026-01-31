import React, { Component } from 'react'
import CourceCart from './CourceCart';
import './App.css'

export default class App extends Component {
  constructor(){
    super();
    this.state = {courses:[
      {name:"Data Structure and Algorithms",duration:"40hrs",price:"Rs.100",img:"Image1.png"},
      {name:"Java Programming",duration:"30hrs",price:"Rs.80",img:"Image2.png"},
      {name:"React JS",duration:"35hrs",price:"Rs.120",img:"Image3.png"},
      {name:"Machine Learning",duration:"40hrs",price:"Rs.200",img:"Image4.jpg"},
    ]}
  }
  render() {
    const {courses}=this.state;
    return (
      <div>
        <div className='app'></div>
          <div className='header'>Cource Catlog - 2500090138 - Meghaj.Kharkar</div>
          <div className='section'>
            {courses.map((data) => (
              <CourceCart data={data}/>
            ))}
          </div>
          <div className='footer'>Copyright @ 2026.All rights reserved. - Meghaj.Kharkar</div>
      </div>
    )
  }
}
