import React from "react";
import emailjs from "@emailjs/browser"
export function ForgotPassword(){


    const handlerSubmit=(e)=>{

        e.preventDefault()

       emailjs.sendForm(


            "serviceId",
            "templateId",           
             e.target,
            "publickeyId"
            
        )
        .then(()=>{alert("Message is sent")

        e.target.reset()
        })
        .catch((error)=>console.log(error))

    }



    return(

        <div>
            <h1>forgot password</h1>

            <form    onSubmit={handlerSubmit}>
                <dt>username</dt>
                <dd><input  type="text"   name="username" placeholder="enter the name"   /></dd>
                <dt>email</dt>
                <dd><input    type="email"  name="email"  placeholder="enter the email" /></dd>
                <dt>message</dt>
                <dd><textarea  type="text"  name="message"     /></dd>
                <button   type="submit">submit</button>
            </form>
        </div>
    )
}