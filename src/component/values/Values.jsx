import Heding from "../Heding/Heding";
import { FaHandHoldingHeart } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa6";
import { SiCodefresh } from "react-icons/si";
import { FaShieldAlt } from "react-icons/fa";
import busketimage from "../../assets/basket-full-vegetables.png";

const value = [
  {
    id: 1,
    title: "Trust",
    description:"It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHandHoldingHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    description:"It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    description:"It is a long established fact that a reader will be distracted by the readable.",
    icon: <SiCodefresh />,
  },
  {
    id: 4,
    title: "100% Organic",
    description:"It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaShieldAlt />,
  },
];

const Values = () => {
  const leftValue = value.slice(0, 2).map((item) => (
    <div key={item.id}  className="flex justify-end items-center gap-4 mb-10">
      <div className="text-right">
        <h3 className="text-zinc-800 text-3xl font-bold">{item.title}</h3>
        <p className="text-zinc-600">{item.description}</p>
      </div>

      <div>
        <span className="flex justify-center items-center text-3xl text-white bg-amber-500 w-14 h-14 rounded-full">
          {item.icon}
        </span>
      </div>
    </div>
  ));

  const rightValue = value.slice(2).map((item) => (
    <div key={item.id} className="flex items-center gap-4 mb-10">
      <div>
        <span className="flex justify-center items-center text-3xl text-white bg-amber-500 w-14 h-14 rounded-full">
          {item.icon}
        </span>
      </div>

      <div>
        <h3 className="text-zinc-800 text-3xl font-bold">{item.title}</h3>
        <p className="text-zinc-600">{item.description}</p>
      </div>
    </div>
  ));

  return (
    <section >
      <div className="max-w-[1400px] mx-auto px-10 mt-15 ">
        <Heding highlight="Our" heding="Value" />

        <div className=" flex flex-row  mt-10 py-20 space-y-15 space-x-10 ">
          {/* LEFT ITEMS */}
          <div className="min-h-100 flex flex-col justify-between     ">{leftValue}</div>

          {/* MIDDLE IMAGE */}
          <div className="md:flex justify-center w-1/2 hidden">
            <img src={busketimage} />
          </div>

          {/* RIGHT ITEMS */}
          <div className="min-h-100 flex flex-col justify-between ">{rightValue}</div>
        </div>
      </div>
    </section>
  );
};

export default Values;
