import React, { useState } from "react";

export default function AddCalc() {
  const [value, setValue] = useState("");
  const handlenumber = (val) => {setValue((item) => item + val);};
  const handleClear = () => { setValue(""); };
  const handleresult = ()=>{
    if(value.includes("+")){
      const parts = value.split("+");
      console.log("parts", parts);
      let sum = 0;
      for(let i = 0; i < parts.length; i++){
        sum = sum + Number(parts[i])
        console.log("sum", sum);
      }
      setValue(sum)      
    }else if(value.includes("-")){
      const parts = value.split("-")
      console.log("minus", parts);
      let substriction = Number(parts[0])
      console.log(substriction);
      for(let i = 1; i < parts.length; i++){
        substriction = substriction - Number(parts[i])
        console.log("substriction", substriction);
      }
      setValue(substriction.toString());
      
    }
  }
  return (
    <div>
      <h2>Add two numbers</h2>
      <div>
        {[0,1,2,3,4,5,6,7,8,9].map((item, index)=>(
          <button key={index} onClick={() => handlenumber(item)}>{item}</button>
        ))}
      </div>
      <div>
        <button onClick={() => handlenumber("+")}>+</button>
        <button onClick={() => handlenumber("-")}>-</button>
      </div>
      <div>
        <button onClick={handleresult}>=</button>
        <button onClick={handleClear}>Clear</button>
      </div>
      <input type="text" value={value} readOnly /> <br />
      
    </div>
  );
}
