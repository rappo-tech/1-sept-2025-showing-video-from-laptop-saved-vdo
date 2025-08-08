'use client'
import { FormEvent } from "react";
import { useWSocket } from "../../../useSocketStore";
export default  function Send(){
const {isConnected,wsResponse,setMsg,msg,ws,id}=useWSocket()

//sendMsg
const sendMsg=(e:FormEvent<HTMLFormElement>)=>{
e.preventDefault()
if(!ws) return 
if(ws.readyState&& WebSocket.OPEN){
ws.send(JSON.stringify({action:'msg',id,msg}))
}
}

return (<div>

<p>{isConnected?"connected":"disconnecetd"}</p>
<form onSubmit={sendMsg}>
<input
type="text"
placeholder="enetr msg "
value={msg}
onChange={(e)=>setMsg(e.target.value)}
/>
<button type="submit">send msg  </button>
</form>

<p>wsResponse:{wsResponse}</p>

</div>)

}