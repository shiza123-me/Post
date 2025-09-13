import { useState } from "react"
function About() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    function check(e) {
        e.preventDefault()
        if(name === '' || email === '' || password === ''){
            setError("Is required")
        }else{
            setError('')
        console.log("hello function")

        }
    }
    return (
        <>
            <h1>name : {name}</h1>
            <h1>email : {email}</h1>
            <h1>password : {password}</h1>


            <form onSubmit={check}>
                <input type="text"  onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
                <input type="email"  onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
                <input type="password"  onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
                <p>{error}</p>
                <button>Click</button>
            </form>



        </>
    )
}
export default About
