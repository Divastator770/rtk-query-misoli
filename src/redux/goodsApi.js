import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const goodsApi=createApi({
    reducerPath:"goodsApi",
    tagTypes:["Products"],//bu yerda biz nimalar bilan ishlayotkanimizzi aniqlashitiramiz
    baseQuery:fetchBaseQuery({baseUrl:"https://jsonplaceholder.typicode.com/"}),
    endpoints:(build)=>({
        getGoods:build.query({
            query:()=> "users",
            providesTags:(result)=>
                result
            ?[
                ...result.map(({id})=>({type:"Products",id})),//bu yerda biz olgan malumotlar massiv korinishida 
                {type:"Products", id:"LIST"}//kelib inga biz tepadagi typeni beramiz va aytamizki biz list bilan 
            ]//ishlayammiz deb.
            :[//bu yerda agar malumot kelmasa malumot qaysi typeda va nima sifatida kelishini aytamiz bu holda 
                (({type:"Products",id:"LIST"}))//Productlar bilan ishlayammiz va ular list korinishida
            ]

      
    }),
    Addproduct:build.mutation({
        query:(body)=>({
            url:"users",//qaysi urldan sorov yuborilishi
            method:"POST",//bu method turi
            body,// bodyda bizga hamma mahsulotlarimiz keladi va shu mahsulotlarga biz yana mahsulot qoshamiz
        }),
        invalidatesTags:[{type:"Products",id:"LIST"}]//buni mutationlarga qoshamiz chunki biz nima bilan ishlaganimizni va nima ozgargani bildirish uchun va buni rtk-query bilgandan song ozi avtomatik tarzda tepadagi querydagi sorovni ishlatadi malumotlarni yangilash uchun shu holatda website avtomatik tarzda ozgaradi
    })
      })
})
export const {useGetGoodsQuery,useAddproductMutation}=goodsApi