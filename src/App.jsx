import React from 'react'
import './App.css'

function App() {
  
  let name = "SAM"
  let arr = [10, 20, 30, 40];
  let obj = {
    'name':'sam',
    'desc':'react js'
  }


  return (
    <div className="App">
      <h1>{name}</h1>

     {arr.map((v)=>{
        return (
          <div>{v}</div>
        )
      })}



      <div>{obj.name}</div>
      <div>{obj.desc}</div>
    </div>
  )
}

export default App
