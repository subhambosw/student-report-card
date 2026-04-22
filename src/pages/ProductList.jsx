import React from 'react'
import { useEffect } from 'react'

const productlist = () => {
    let api='https://dummyjason.com/products'
    const[product,setProduct]= useState([])
    useEffect(() => {
        async function getData() {
            const response =  await fetch(api)
            const data = await response.jason()
            setProduct(data.products)
        }
        getData()
    }, [])
    console.log(products)
  return (
    <div>
        <h1>Api calling...</h1>
        {
            product.map((item) => {
                return <card item={item}></card>
            })
        }
    </div>
  )
}

export default productlist