import {create} from 'zustand'

interface all{
 userName:string
}

type store={
stockName:string,
setStockName:(stockName:string)=>void,  
quantity:number, 
setQuantity:(quantity:number)=>void, 
buyPrice:number,
setBuyPrice:(buyPrice:number)=>void,
all:all[], 
setAll:(all:all[])=>void
}

export const store=create<store>((set)=>({
stockName:'',
setStockName:(stockName:string)=>set({stockName}),  
quantity:0, 
setQuantity:(quantity:number)=>set({quantity}), 
buyPrice:0,
setBuyPrice:(buyPrice:number)=>set({buyPrice}), 
all:[], 
setAll:(all:all[])=>set({all})
}))