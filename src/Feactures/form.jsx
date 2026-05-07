import React from "react";
import { Formik, useFormik } from "formik";
import * as Yup from "yup";
 function Student(){
    var studentform=useFormik(
        {
             initialValues:{
                firstname:"",
                lastname:"",
                age:"",
                gender:""
             },
    onSubmit:()=>{
        console.log(studentform.values)
    }
        })
        return(
                <div>
                    <h1>StudentForm</h1>
                    <p>{JSON.stringify(studentform)}</p>
                    <form onSubmit={studentform.handleSubmit}>
                        <input type="text" placeholder="Enter Firstname" name="firstname" onChange={studentform.handleChange}></input>
                        <br/>
                        <br/>
                        <b>{studentform.errors.firstname}</b>
                        <input type="text" placeholder="Enter Secondname" name="lastname" onChange={studentform.handleChange}></input>    
                        <br/>
                        <br/>
                        <input type="text" placeholder="Enter your age" name="age" onChange={studentform.handleChange}></input>
                        <br/>
                        <br/>
                        <input type="radio" name="gender" onChange={studentform.handleChange} value="female"/>:Female
                        <input type="radio" name="gender" onChange={studentform.handleChange} value="male"/>:Male 
                        <input type="radio" name="gender" onChange={studentform.handleChange} value="others"/>:Others   
                        <br/>
                        <button type="submit">Submit</button>       
                    </form>
                </div>
        )
 }
 export default Student;