import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import CoffeeCard from './CoffeeCard';

const Home = () => {
    const inititalCoffees = useLoaderData(); // Loads all data from server 
    const [coffees,setCoffees] = useState(inititalCoffees) 

    return (
        <div>
            <div className='grid grid-cols-1 gap-5 md:grid-cols-2 p-5'>
                {
                    coffees.map(coffee => <CoffeeCard 
                        key={coffee._id} 
                        coffees ={coffees}
                        setCoffees = {setCoffees}
                        coffee={coffee}></CoffeeCard>)
                }
            </div>
        </div>
    );
};

export default Home;