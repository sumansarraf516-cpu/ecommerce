import { useState } from "react";
function Contactpage(){
    const [name,setName] = useState("")
    const[email,setName] = useState("")
    const[message,setName] = useState("")

    const handlesubmit = (e) =>{
        e.preventDefault();
        setName("")
        setEmail("")
        setMessage("")

    }
    return(
        <>
        <div>
            <h1>contactus</h1>
            <p>if have any question ,please reach out to usa at contact@ecommerce.com</p>

            <form onsubmit={handlesubmit}>
                <div>
                    <label html for="name">Name:</label>
                    <input type="text" id="name" name="name" value={name} onChange={(e)=>
                    setName(e.target.value)}/>
                    {name===" "&&<p>Name is required</p>}
                </div>

                <div>
                    <label html for="email">Email:</label>
                    <input type = "email" id ="email" name = "email" value = {email} onChange={(e)=>
                    setEmail(e.target.value)}/>
                    {email===" "&&<p>Email is required</p>}
                    
                </div>

                <div>
                    <label htmlfor="message">Message:</label>
                    <textarea id = 'message' name = "message" value = {message} onChangeCapture={(e)=>
                        setMessage(e.target.value)}/>
                        {message===" "&&<p>message is required</p>}

                </div>
                <button type= "submit">send message</button>

            </form>
        </div>
        </>
    );
}
export default Contactpage;
   
