import moment from 'moment'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'

function CustomerDetailsPage({data}) {
    console.log(data);
    const router = useRouter();

    const deleteHandler = async () => {
        const res = await fetch(`/api/delete/${data._id}`,{
            method:"DELETE"
        });
        const newRes = await res.json();
        if(newRes.status === "success") router.push("/")
    }
  return (
    <div className='customer-detail'>
        <h4>Customers Details</h4>
        <div className='customer-detail__main'>
            <div className='customer-detail__item'>
                <span>Name:</span>
                <p>{data.name}</p>
            </div>
            <div className='customer-detail__item'>
                <span>lastName:</span>
                <p>{data.lastName}</p>
            </div>
            <div className='customer-detail__item'>
                <span>Email:</span>
                <p>{data.email}</p>
            </div>
            <div className='customer-detail__item'>
                <span>Phone:</span>
                <p>{data.phone}</p>
            </div>
            <div className='customer-detail__item'>
                <span>Address:</span>
                <p>{data.address}</p>
            </div>
            <div className='customer-detail__item'>
                <span>PostalCode:</span>
                <p>{data.postalCode}</p>
            </div>
            <div className='customer-detail__item'>
                <span>Date:</span>
                <p>{moment(data.date).utc().format("YYYY-MM-DD")}</p>
            </div>
        </div>
        {data.products.length !== 0 && (
            <div className='customer-detail__products'>
            <p>Name</p>
            <p>Price</p>
            <p>Quantity</p>
            {data.products.map((product,index)=>(
                <React.Fragment key={index}>
                    <span>{product.name}</span>
                    <span>{product.price}</span>
                    <span>{product.qty}</span>
                </React.Fragment>
            ))}
        </div>
        )}
        <div className='customer-detail__buttons'>
            <p>Delete or Edit?</p>
            <button onClick={deleteHandler}>Delete</button>
            <Link href={`/edit/${data._id}`}>Edit</Link>
        </div>
    </div>
  )
}

export default CustomerDetailsPage