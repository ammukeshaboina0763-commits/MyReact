
import React from 'react'
const App=()=>{
  return(
    <div style={{   
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f0f4f8"}}>

      <div style={{
        backgroundColor: "black",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        width: "700px",
      }}>
        <div style={{color:"white",
              fontFamily: "Libre Baskerville, serif",
              fontSize: "18px",
              lineHeight: "1.8"
        }}>
      <h1 > Interstellar (2014) </h1>
      <h2>Mankind was born on Earth. It was never meant to die here.</h2>
      <p>It explores time, love, and science in a deeply emotional way.</p>
      <p>It’s been 11 years since it was released!</p>
      </div>
      </div>
      </div>
  );
}
export default App;