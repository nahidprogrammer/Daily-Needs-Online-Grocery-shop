import Heding from '../Heding/Heding';
import Button from '../Button/Button';

import frutsimage1 from "../../assets/fruits-and-veggies.png"
import frutsimage2 from "../../assets/dairy-and-eggs.png"
import frutsimage3 from "../../assets/meat-and-seafood.png"


const Categori = [
    {
        id: 1,
        titel: "Fruits & Veggies",
        discriptions: " Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
        Image: frutsimage1
    },
    {
        id: 2,
        titel: "Dairy & Eggs",
        discriptions: " Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
        Image: frutsimage2
    },
    {
        id: 3,
        titel: "Meat & SeaFood",
        discriptions: "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
        Image: frutsimage3
    },
];

const CategorySection = () => {

    const cardRenders = Categori.map(card => {
        return (

            <div key={card.id} className='flex-1 basis-[300px]'>

                {/* card image */}
                <div className=' w-full min-h-[30vh] relative -mb-10'>
                    <img src={card.Image} alt={card.titel} className='absolute  bottom-0' />
                </div>

                {/* card content */}

                <div className=' bg-zinc-100 pt-17 p-8  rounded-xl'>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{card.titel}</h3>
                    <p className='text-zinc-600 mt-3 mb-9'>{card.discriptions}</p>
                    <Button content="See All" />
                </div>
            </div>
        )
    })

    return (
        <section>
            <div   className='max-w-[1400px] mx-auto px-10' >
                <div className='  py-20'>
                    <Heding highlight=" Shop " heding="by Category" />
                </div>

                <div className='flex flex-wrap  gap-10 md:mt-15'>
                    {cardRenders}
                </div>
            </div>
        </section>
    );
};

export default CategorySection;
