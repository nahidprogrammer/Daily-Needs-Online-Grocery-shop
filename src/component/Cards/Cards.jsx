import React from 'react';
import { FaHeart, FaPlus } from 'react-icons/fa6';
import Button from './../Button/Button';

const Cards = ({ image,name, price }) => {
    return (
        <div className="p-10 rounded-xl shadow-md bg-white">
            <div className="flex justify-between mb-3">
                <span className='text-zinc-200 text-2xl'><FaHeart /> </span>
                <button><FaPlus /></button>
            </div>

            <div className="w-full flex justify-center">
                <img src={image} alt={name} className="w-32 h-32 object-contain" />
            </div>

            <div className="mt-3 text-center">
                <h3 className="font-bold text-lg">{name}</h3>
                <p className="text-black-500 font-bold">${price}</p>
                <Button content='Buy Now' />
            </div>
        </div>
    );
};

export default Cards;
