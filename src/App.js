// // import logo from './logo.svg';
// // import './App.css';
// // import './First.js';
// import First from './First.js';
// import Second from './Second.js';

// function App() {
//   return (
//     <div>
//       <First/>
//       <Second/>
//     </div>
    
//   )
// }

// export default App;




// import Background from "./Background";

// function App() {
//     return (
//         <div>
//             <Background />
//         </div>
//     );
// }

// export default App;



// import { useInsertionEffect } from "react";
// import Counter from "./Counter";

// function App() {
//     return (
//         <div>
//             <Counter />
//         </div>
//     );
// }

// export default App;


//task//jul_3


// import React from "react";
// import Counter from "./Counter";

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;

/// task 4///
// import HomePage from "./pages/HomePage";

// function App() {

//     return (
//         <HomePage />
//     );
// }

// export default App;


//task 6//

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import AtomicHabits from "./pages/AtomicHabits";
import Alchemist from "./pages/Alchemist";
import RichDadPoorDad from "./pages/RichDadPoorDad";
import Ikigai from "./pages/Ikigai";
import DeepWork from "./pages/DeepWork";
import ThinkGrowRich from "./pages/ThinkGrowRich";

import JamesClear from "./pages/JamesClear";
import PauloCoelho from "./pages/PauloCoelho";
import RobertKiyosaki from "./pages/RobertKiyosaki";
import HectorGarcia from "./pages/HectorGarcia";
import CalNewport from "./pages/CalNewport";
import NapoleonHill from "./pages/NapoleonHill";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books" element={<Books />} />

      <Route path="/books/atomic-habits" element={<AtomicHabits />} />
      <Route path="/books/the-alchemist" element={<Alchemist />} />
      <Route path="/books/rich-dad-poor-dad" element={<RichDadPoorDad />} />
      <Route path="/books/ikigai" element={<Ikigai />} />
      <Route path="/books/deep-work" element={<DeepWork />} />
      <Route path="/books/think-and-grow-rich" element={<ThinkGrowRich />} />

      <Route path="/authors" element={<Authors />} />

      <Route path="/authors/james-clear" element={<JamesClear />} />
      <Route path="/authors/paulo-coelho" element={<PauloCoelho />} />
      <Route path="/authors/robert-kiyosaki" element={<RobertKiyosaki />} />
      <Route path="/authors/hector-garcia" element={<HectorGarcia />} />
      <Route path="/authors/cal-newport" element={<CalNewport />} />
      <Route path="/authors/napoleon-hill" element={<NapoleonHill />} />

      <Route path="/about" element={<About />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;