import { use, useState } from "react";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
 
 export default function App(){
  return (
  <div>
        <Steps /> 
        <Counter />

  </div>) 
 }
  function Counter(){
    let [count,isCount] =useState(1);
    let [jp,isJp] = useState(1);
     
    const date = new Date();
    date.setDate (date.getDate() + count)

    function Add(){
    
      isCount((stu)=> stu +jp)
    }
    function  Sub(){
       
         isCount((stu)=> stu -jp) 
          }

          function SubJump(){
            isJp((j)=> j -1)
          }
          function AddJump(){
            isJp((j)=> j +1)
          }
    return (
      <>
      <div className="steps">
      <div className="numbers">
         
        <button style={{"color":"#ffff", "backgroundColor":"#7950f2"}}onClick={Sub}  >-</button>
      
        <h3>Count  : {count}</h3>
         <button style={{"color":"#ffff", "backgroundColor":"#7950f2"}} onClick={Add} >+</button>
      </div>
      </div>
          
      <div className="steps">
        <div className="numbers">

         <button style={{"color":"#ffff", "backgroundColor":"#7950f2"}}onClick={SubJump}  >-</button>
      
          <h3>Jump  : {jp}</h3>
         <button style={{"color":"#ffff", "backgroundColor":"#7950f2"}} onClick={AddJump} >+</button>
         
        </div>
      </div>
           <div className="steps">

              { count=== 0 ? "Today is " : count >0 ? `${count} days from today is`: `${count} days ago was`} 
              <h2>
              <span> {date.toDateString()}</span>
              </h2>
           </div>
          
          
          
      </>
     

    );
  } 

  

 function Steps(){
  
   const [step,setStep] = useState(1);
   const [isOpen,setIsOpen] = useState(true);
  
   
       function handlePrevious(){
        if (step >1)
        setStep((s)=> s-1);
        
    }
    function handleNext(){
      if(step < 3)
   setStep((s)=>s+1);
  //  setStep((s)=>s+1);


    }

  return (
    <div>
      <button className="close" onClick={()=>setIsOpen(!isOpen)}>&times;</button>
   
   { isOpen &&(
    <>
      <div className="steps">
    
        <div className="numbers">
          <div className={`${step >= 1 ? "active":""}`}>1</div>
          <div className={`${step >= 2 ? "active":""}`}>2</div>
          <div className={`${step >= 3 ? "active":""}`}>3</div>
          
        </div>
        <p className="message">
          Step {step} : {messages[step-1]}
        
        </p>
        <div className="buttons">
          <button style={{"color":"#ffff", "backgroundColor":"#7950f2"}} onClick={handlePrevious }>Previous</button>
          <button style={{"color":"#ffff", "backgroundColor":"#7950f2"}} onClick={handleNext}>Next</button>
        </div>

      </div>
    </>
   )
 }
 </div>
);
   
  
}