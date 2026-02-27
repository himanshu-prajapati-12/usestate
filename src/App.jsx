import React from 'react'
import { useState } from 'react'

const App = () => {
const [inc,SetInc] = useState(0)

function inc1(){
SetInc(inc+1);

}
function dec2(){
SetInc(inc-1);
}

  return (
    <div>
      <div>
        <p>{inc}</p>
       
      </div>
      <button onClick={inc1}>incrise</button>
      <button onClick={dec2}>Decrise</button>
    </div>
  )
}

export default App