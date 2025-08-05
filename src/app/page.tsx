"use client"
import {use, useState} from "react";
import options from "./data/CharOptions";
import CheckBox from "./components/CheckBox";
import Pass from "./model/Pass";
export default function Home() {
  const [size, setSize] = useState<number>(8);
  const [charType, setCharType] = useState(options);
  const [pass, setPass] = useState("");

  const handleOnChange = (indice:number)=>{
    console.log(charType)
    const aux = [... charType]
    aux[indice].value = !aux[indice].value;
    setCharType([...aux])
  }

  const generatePass =()=>{
      const newPass = Pass.generatePass(size, charType);
      setPass(newPass);
  }

  return (
    <main className="flex flex-col items-center justify-center h-full">
      <h1 className="text-4xl text-gray-200 mb-4 text-center font-bold">Pass Generator</h1>
      <div className="w-1/5 bg-slate-700 text-gray-200 rounded-md p-8">
          <div className="flex flex-col gap-3 text-2x1">
              <label className="flex justify-between">
                <span>Pass Length:</span> 
                <span className="text-blue-500"> {size} </span>
              </label>
              <input 
              type="range"
              min={5}
              max={30}
              value={size}
              onChange={(e)=>setSize(+e.target.value)}
              ></input>
          </div>

          <div className="flex flex-col my-3">
          {charType.map((option, i)=>{
            return (<CheckBox 
            key={option.id}
            id={option.id}
            label={option.label}
            checkbox={option.value}
            handleOnChange={()=>handleOnChange(i)}
            />);
          })}
          </div>

          <button className={`
          text-white bg-blue-500 text-lg font-bold w-full rounded
          p-2 mt-3
           `}
           onClick={generatePass}>   
           Generate Pass
          </button>

          <div className="text-gray-500 bg-gray text-lg font-bold w-full rounded text-center mt-5">
            {pass}
          </div>
      </div>
    </main>
  )
}
