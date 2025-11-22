import { FaArrowRight } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#f7f7f7] py-16 px-10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + Description */}
        <div>
          <h1 className="text-3xl font-bold">
            Daily<span className="text-orange-500">N</span>eeds
          </h1>

          <p className="mt-4 text-zinc-600 text-sm leading-relaxed">
            Bred for a high content of beneficial substances.<br />
            Our products are all fresh and healthy.
          </p>

          <p className="mt-6 text-sm text-zinc-600">
            2025 © All Right Reserved
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xl font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-zinc-700">
            <li className="cursor-pointer hover:text-orange-500">About</li>
            <li className="cursor-pointer hover:text-orange-500">FAQ's</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xl font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-zinc-700">
            <li className="cursor-pointer hover:text-orange-500">Support center</li>
            <li className="cursor-pointer hover:text-orange-500">Feedback</li>
            <li className="cursor-pointer hover:text-orange-500">Contact us</li>
          </ul>
        </div>

        {/* Stay Connected */}
        <div>
          <h3 className="text-xl font-bold mb-4">Stay Connected</h3>

          <p className="text-zinc-600 text-sm mb-3">
            Questions or Feedback?<br /> We’d love to hear from you.
          </p>

          <div className="flex items-center bg-white rounded-lg shadow-md overflow-hidden w-full">
            <input
              type="text"
              placeholder="Email address"
              className="px-4 py-3 outline-none flex-1 text-sm"
            />
            <button className="bg-orange-500 px-5 py-3 text-white text-lg">
              <FaArrowRight />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
