import React, { useState } from 'react'
import { useAddproductMutation, useGetGoodsQuery } from './redux/goodsApi'

const App = () => {
  const {data=[],isLoading}=useGetGoodsQuery()
  const [state,setState]=useState('')//state inputning valuesini boshqarish uchun
  const [addproduct,{isError}]=useAddproductMutation()//bu yerdagi addproduct funksiya asynxron boladi
  const handleAddproduct= async()=>{//shuning uchun handleaddproductni ham biz asynxron qilishimiz kerak boladi.
if(state){
   await addproduct({name:state}).unwrap()//unwrap sizga statedagi malumotni ozini olib beradi lekin aslida u obyektda boshqa narsalar bilan ham keladi shuning uchun unwrap ishlatilinadi
   setState('')
}
  }
  if(isLoading){
     return <h1>Loading .......</h1>
  }
  return (
    <div>
      <div>
        <input value={state} type="text" onChange={(e)=>setState(e.target.value)} />
        <button onClick={handleAddproduct}>add</button>
      </div>
     <ul>
      {data.map(i=>(<li key={i.id}>{i.name}</li>))}
      </ul> 
    </div>
  )
}

export default App
