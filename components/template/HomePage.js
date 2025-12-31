import React from 'react'
import Card from '../modules/Card'

function HomePage({customers}) {
    console.log(customers);
  return (
    customers.length ? customers.map((customer)=>(
        <Card key={customer._id} {...customer} />
    )):(<h1 style={{color:"white"}}>No Added Customer</h1>)
  )
}

export default HomePage