import { CheckCircle2 } from "lucide-react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <div className="mt-20 scroll-mt-20" id="workflow">
      <h2 className=" text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide mb-8">
        Accelerate your{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          {" "}
          coding workflow
        </span>
      </h2>

      <div className="flex flex-wrap justify-center">
        <div className="w-full lg:w-1/2 p-2">
          <img src={codeImg} alt="Code" />
        </div>
        <div className="w-full lg:w-1/2 pt-12">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex items-center mb-8 justify-center">
              <div className="text-green-400 p-4 mx-6 bg-neutral-900 rounded-full">
                <CheckCircle2 />
              </div>
              <div className="flex flex-col">
                <h5 className="mt-1 mb-2 text-xl">{item.title}</h5>
                <p className="text-neutral-500 text-md">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflow;
