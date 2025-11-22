import React from 'react';

const Heding = (props) => {
    return (
        <div className='w-fit mx-auto'>
            <div>
                <h2 className='md:text-5xl text-[2.5rm] font-bold'> <span className='text-orange-500' > {props.highlight}</span>{props.heding}</h2>
            </div>
            <div className='md:w-34 w-20 h-1 bg-orange-300 md:mt-6 mt-1 ml-auto'>
            </div>
        </div>
    );
};

export default Heding;