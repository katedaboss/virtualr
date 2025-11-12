import { pricingOptions } from "../constants";
import { CheckCircle2 } from "lucide-react";

const Pricing = () => {
  return (
    <div className="mt-20 scroll-mt-20" id="pricing">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center tracking-wider my-8">
        Pricing
      </h2>
      <div className="flex flex-wrap">
        {pricingOptions.map((options, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <div className="border border-neutral-700 rounded-xl  p-10">
              <p className="text-4xl mb-6">
                {options.title}
                {options.title === "Pro" && (
                  <span className="bg-gradient-to-r  from-orange-500 to-red-400 text-transparent bg-clip-text text-xl  ml-2">
                    {" "}
                    (Most Popular)
                  </span>
                )}
              </p>
              <p className="text-4xl">
                {options.price}
                <span className="ml-2 text-neutral-500 text-sm tracking-tight">
                  {" "}
                  /Month
                </span>
              </p>
              <ul>
                {options.features.map((feature, index) => (
                  <li className="flex mt-8 items-center">
                    <CheckCircle2 />
                    <span className="ml-2">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="px-3 py-2 border border-orange-900 inline-flex justify-center items-center text-center w-full h-12 p-5 mt-30 tracking-wide text-xl rounded-lg hover:bg-orange-900"
              >
                Suscribe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
