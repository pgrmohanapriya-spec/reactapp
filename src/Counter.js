// import { useEffect, useState } from 'react';
// function Counter() {
//     const [count, setCount] = useState(0);
//     useEffect(()=>{
//         console.log(count)

//         return
//     }, [count]);

//     function increment() {
//         setCount(count + 1);
//     }

//     function decrement() {
//         setCount(count - 1);
//     }

//     function reset() {
//         setCount(0);
//     }

//     return (
//         <>
//             <h1>{count}</h1>
//             <button onClick={increment}>Increment</button>
//             <button onClick={decrement}>Decrement</button>
//             <button onClick={reset}>Reset</button>
//             {count>10 && <p>Count is greater than 10</p>}
//         </>
//     );
// }

// export default Counter;


//task//

import React, { useState } from "react";

function Counter() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div>
      <h1> Counter</h1>

      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Enter something"
      />

      <p> Count: {text.length}</p>

      {text.length > 0 && text.length < 3 && (
        <p>Enter more characters</p>
      )}
    </div>
  );
}

export default Counter;