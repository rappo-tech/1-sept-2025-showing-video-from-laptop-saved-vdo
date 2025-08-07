'use client'
import Link from "next/link"
import { useSession,signIn,signOut } from "next-auth/react"

export  default function HOME() {
const{data:session,status}=useSession()
if(status==='loading'){
return <p>checking info... </p>
}

if(status==='unauthenticated'){
return <button className="bg-green-400 hover:bg-amber-50"  
onClick={()=>signIn('google')}
>sign in </button>
}

  return (<div>

<Link href={'/loginUsers'}>
<button className="bg-pink-900 hover:bg-amber-50">start stream </button>
</Link>

<p className="bg-yellow-500">{session?.user?.name}</p>
<button onClick={()=>signOut()}>log out </button>

  </div>)
}
//6August2025-whatsapp(1:1)-frnt-bknd-wssRooms-frnt