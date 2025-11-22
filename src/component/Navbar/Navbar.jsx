import React, { useState } from 'react';
import { FaHeart } from "react-icons/fa6";
import { FaCartShopping } from "react-icons/fa6";
import { FiSearch } from "react-icons/fi";
import { TbMenu2,TbMenu3 } from "react-icons/tb";




const Navbar = () => {

    const [showmenu, setShowmenu] = useState(false);
    const toggleMenu = () => {

        setShowmenu(!showmenu);
    }



    return (
        <header className='bg-white fixed top-0 right-0 left-0 z-50'>

            <nav className=' max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] items-center flex justify-between '>

                <a className='text-3xl font-semibold' href="#">Daily<span className='text-orange-500 font-extrabold'>N</span>eeds</a>

                <ul className='md:flex items-center gap-x-15 hidden'>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>

                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-500'>About US</a>

                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider  text-zinc-800  hover:text-orange-500'>Prossess</a>

                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800  hover: hover:text-orange-500'>Contact us</a>

                    </li>
                </ul>

                <div className=' flex   item-center space-x-5'>

                    <div className='md:flex  p-1 border-2 border-orange-500 rounded-full hidden'>
                        <input type="text" name="text" id="text" placeholder='search..' autoComplete='off' className=' flex h-[4vh]  px-3 focus:outline-none' />
                        <button className='text-white bg-linear-to-b from-orange-400 to-orange-500 h-10 w-10 flex justify-center items-center rounded-full text-xl'> <FiSearch />
                        </button>
                    </div>

                    <div className='flex justify-center items-center space-x-5'>
                        <a href="" className='text-red-400 text-2xl'>
                            <FaHeart />
                        </a>
                        <a href="" className='text-2xl text-zinc-800'>
                            <FaCartShopping />
                        </a>
                        {/* ham barger */}


                        <button className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                            {showmenu ? <TbMenu3 /> : <TbMenu2 />
                            }
                        </button>

                        {/* mobile menu */}

                        <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-md shadow-xl rounded-md p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showmenu ? 'left-1/2' : ""}`}>
                            <li>
                                <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>

                            </li>
                            <li>
                                <a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-500'>About US</a>

                            </li>
                            <li>
                                <a href="#" className='font-semibold tracking-wider  text-zinc-800  hover:text-orange-500'>Prossess</a>

                            </li>
                            <li>
                                <a href="#" className='font-semibold tracking-wider text-zinc-800  hover: hover:text-orange-500'>Contact us</a>

                            </li>

                            <li className='flex  p-1 border-2 border-orange-500 rounded-full md:hidden'>
                                <input type="text" name="text" id="text" placeholder='search..' autoComplete='off' className=' flex h-[4vh]  px-3 focus:outline-none' />
                                <button className='text-white bg-linear-to-b from-orange-400 to-orange-500 h-10 w-10 flex justify-center items-center rounded-full text-xl'> <FiSearch />
                                </button>
                            </li>

                        </ul>


                    </div>


                </div>

            </nav>
        </header>



    );
};

export default Navbar;