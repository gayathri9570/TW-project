import React from "react";

function RecipesCard({recipe,descript}){
    return(
        <div className="p-1 m-2 border" style={{width:"10em"}}>
            <b>{recipe.name}</b>
            <img src={recipe.image} style={{width:"100%"}} alt="" />
            <button className="border rounded" onClick={()=>{descript(recipe)}}>Decription</button>
        </div>
    );
}
export default RecipesCard;