import React,{useState} from "react"

function BookAppointment(){

const [name,setName] = useState("")
const [service,setService] = useState("")

const submitForm=()=>{
alert("Appointment Booked")
}

return(

<div>

<h2>Book Appointment</h2>

<input
placeholder="Enter Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/>

<input
placeholder="Service"
onChange={(e)=>setService(e.target.value)}
/>

<br/>

<button onClick={submitForm}>Book</button>

</div>

)

}

export default BookAppointment