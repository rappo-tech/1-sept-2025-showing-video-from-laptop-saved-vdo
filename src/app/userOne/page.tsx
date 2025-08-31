'use client'
import { useState } from "react"
import { store } from "../../../useSocketStore"
import axios from "axios"


export default function UserOne() {
    const {
        all, setAll
    } = store()
    
    const [status, setStatus] = useState<string>('')
    const[msg,setMsg]=useState<string>('')
    const[sender,setSender]=useState<string>('')
    const[post,setPost]=useState<string>('')
    const[active,setActive]=useState<string>('')
    

    // getAll - fixed endpoint path
    const getAll = async () => {
        try {
            const response = await axios.get('/api/protected/getUser')
            if (response.status === 200) { // Changed from 201 to 200 for GET requests
                setAll(response.data)
                setStatus('Data loaded successfully')
            }
        } catch (error) {
            console.error('Error fetching data:', error)
            setStatus('Error loading data')
        }
    }
    
    // createPortfolio - fixed typo and error handling
    const createPortfolio = async () => {
        try {
            const response = await axios.post('/api/protected/createPortfolio', {
                userName:active,
              sender,msg
            }, {
                headers: { "Content-Type": "application/json" }
            })
            
            if (response.status === 201) {
                setStatus(`Portfolio created: ${response.data.id}`)
            }
        } catch (error) {
            console.error('Error creating portfolio:', error)
            setStatus('Error creating portfolio')
        }
    }
    
const createPost=async()=>{
try{
const response=await axios.post('/api/protected/createPost',{userName:active,post},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data.id)
}
}catch{
setStatus('try catch err frontnd ')
}
}

const delteall=async()=>{
try{
const response=await axios.delete("/api/protected/deletex") 
if(response.status===201){
setStatus(response.data)
getAll()
}
}catch{
setStatus('try catch error ')
}
}





    return (
        <div className="p-4 space-y-4">
<p>active user:{active}</p>
            <button 
                onClick={getAll}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
                Get All Users
            </button>
            
            <div className="space-y-2">
                {all.map((element, index) => {
                    return (
                        <div key={index} className="border p-2 rounded">
                            <p>User: {element.userName}</p>
                            <button 
                                onClick={() => setActive(element.userName)}
                                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                            >
                                Create Portfolio
                            </button>
                        </div>
                    )
                })}
            </div>
            
            <div className="space-y-2">
                <input
                    type="text"
                    placeholder="Enter sedner name "
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    className="border p-2 rounded w-full"
                />
                <input
                    type='text'
                    placeholder="msg"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="border p-2 rounded w-full"
                />
<button onClick={createPortfolio}> create msg </button>

                  <input
                    type='text'
                    placeholder="post"
                    value={post}
                    onChange={(e) => setPost(e.target.value)}
                    className="border p-2 rounded w-full"
                />
                
<button onClick={createPost}>create post </button>
            </div>
            
            <p className="text-sm">Status: {status}</p>
            <button onClick={delteall} className="bg-red-500  ml-20">delete</button>
        </div>
    )
}