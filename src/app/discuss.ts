/*
urbanclap--

allServiceProviders{
serviceName, 
serviceProviderName, 
serviceChat:[serviceName,sender:userName,msg]
}


feature:{serviceGiver:user}chat,show who are online & offline 

api==>1.getProviders.ts(diff 4 user and admin),2.sendMsgs.ts,
3.websoket.ts==> allServiceGuysObj:<string,websocket>={}
frontend==>4.loginUser.tsx,(chrome)(1,2)
5.loginAdmin.tsx(online),(brave)=>(1,2)
logiAdmin.tsx(offline)(edge)=>(1,2)
6.useStateStore.ts



*/