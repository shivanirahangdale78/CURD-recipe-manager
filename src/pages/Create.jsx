import { nanoid } from 'nanoid'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { recipecontext } from '../context/RecipeContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Create = () => {
  const navigate= useNavigate();
  const {data,setdata}=useContext(recipecontext)
   const {register, handleSubmit,reset }= useForm()

   const submitHandler = (recipe)=>{
    recipe.id = nanoid();
    const copydata = [...data];
    copydata.push(recipe);
    setdata(copydata);
   localStorage.setItem("recipe",JSON.stringify(copydata));
  toast.success("New Recipe Create!");
   reset();
   navigate("/recipes");
   };
  return (
    <form onSubmit={handleSubmit(submitHandler)}>
        <input  className="block border-b outline-0 p-2 "
         {...register("image")}
         type="url"
         placeholder='Enter Image url'
          />  
        <small className='text-red-400'>this is how the error is shown</small>
        
        <input  className="block border-b outline-0 p-2 "
         {...register("title")}
         type="text"
         placeholder='Recipe Title' />  
         

         <input  className="block border-b outline-0 p-2 "
         {...register("chef")}
         type="text"
         placeholder='chef name' />  
         

         <textarea  className="block border-b outline-0 p-2 "
         {...register("desc")}
         placeholder='//start from here'
         ></textarea> 
        

          <textarea  className="block border-b outline-0 p-2 "
         {...register("ingr")}
         placeholder='//write ingredients seperated by comma'
         ></textarea> 
        

          <select className=" block border-b outline-0 p-2 "
         {...register("category")}
         
         > 
        <option value="breakfast">breakfast</option>
        <option value="lunch">lunch</option>
         <option value="dinner">Dinner</option>
         </select> 
         

         <button className='mt-5 block bg-gray-900 px-4 py-2 rounded'>Save Recipe</button>
        
    </form>
  )
}

export default Create;