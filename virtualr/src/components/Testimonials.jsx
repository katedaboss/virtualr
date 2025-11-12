import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div className="mt-20 tracking-wide scroll-mt-20" id="testimonials">
      <h2 className="text-center text-3xl sm:text-5xl lg:text-6xl tracking-wide my-10 lg:my-20">
        What people are saying
      </h2>
      <div className="flex flex-wrap justify-center">
        {testimonials.map((testimonial, index) => (
          <div className="w-full sm:w-1/2 lg:w-1/3 px-4 py-2">
            <div className="flex flex-col p-6 text-md border border-neutral-800 font-thin">
              <p className="">{testimonial.text}</p>
              <div className="flex items-start mt-8">
                <img
                  src={testimonial.image}
                  alt={testimonial.user}
                  className="w-12 h-12 rounded-full mr-6 border border-neutral-300"
                />
                <div>
                  <p>{testimonial.user}</p>
                  <p className="text-sm italic text-neutral-600 font-normal">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
