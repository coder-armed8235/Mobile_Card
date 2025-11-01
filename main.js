import React from "react";
import ReactDOM from "react-dom/client";
import arr from "./src/utils";
import Card from "./src/Card";
function App(){

   return(
    <div className="container">
        {
            arr.map((value,index)=>{
            return(
                <div className="card" key={index}>
                <Card value={value}></Card>
                </div>
            )
                
            })
        }
    </div>
   )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>)