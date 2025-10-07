import React from 'react';
import { useLoaderData } from 'react-router';

const CoffeeDetails = () => {

    const coffee = useLoaderData();
    const {name,price,quantity} = coffee;
    return (
        <div>
            <h1 className='text-center text-4xl'>Coffee Details</h1>
            Name: {name} <br />
            Price: {price} <br />
            Quantity:{quantity}
        </div>
    );
};

export default CoffeeDetails;