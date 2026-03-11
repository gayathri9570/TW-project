import React  from "react";
import RecipesCard from "./RecipesCard";
import { useState } from "react";

function Recipes(){
    const [recipes, setRecipes] = useState([]);
    const [description, setDescription] = useState("");
    React.useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then(res=>res.json())
        .then(data=>
        {
            setRecipes(data.recipes);
        });
    },[]);
    function descript(recipe){
        setDescription(recipe.ingredients.join(","));
    }
    return(
        <div className="border rounded border-success m-2">
           <div className="d-flex flex-wrap justify-content-evenly">
            {recipes.map((recipe)=>{
                return <RecipesCard recipe={recipe} descript={descript}></RecipesCard>
            })}
           </div>
              {description &&
           <div className="m-2 p-2" style={{position:"fixed", top:"50%", right:"50%", transform:"translate(50%, -50%)", backgroundColor:"lightgray", width:"300px",height:"200px",textAlign:"center", border:"2px solid black", borderRadius:"10px"}}>
            <b>Description:</b>
            <p>{description}</p>
            <button onClick={()=>setDescription("")} style={{position:"absolute",top:"5px",right:"5px"}}>&#10060;</button>
           </div>
}
        </div>
    );
}

export default Recipes;