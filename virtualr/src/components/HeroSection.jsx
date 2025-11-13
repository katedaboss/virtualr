import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
        VirtualR build tools
        <span className="bg-gradient-to-r from-orange-400 to-red-800 text-transparent bg-clip-text">
          {" "}
          for developers
        </span>
      </h1>
      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
        Empower your creativity and bring your VR app ideas to life with our
        intuitive development tools. Get started today and turn your imagination
        into immersive reality
      </p>

      <div className="mt-8">
        <a
          href="#"
          className="bg-gradient-to-r from-orange-500 to-orange-800 rounded-md px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base mr-2"
        >
          Start for free
        </a>
        <a
          href="#"
          className="border rounded-md px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base"
        >
          Documentation
        </a>
      </div>

      <div className="flex justify-center mt-10 ">
        <video
          autoPlay
          loop
          muted
          className="w-1/2 border rounded-md mx-2 my-4 border border-orange-700 border-shadow-400"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag
        </video>
        <video
          autoPlay
          loop
          muted
          className="w-1/2 border rounded-md mx-2 my-4 border-orange-700 border-shadow-400"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
