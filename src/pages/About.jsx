import profile1 from "../assets/chichi.jpg";
import profile2 from "../assets/chichiee.jpg";
import profile3 from "../assets/photo.jpg";
import { useEffect, useState } from "react";

function About() {
  const strengths = [
    "Problem Solving",
    "Quick Learner",
    "Team Player",
    "Creative Thinking",
    "Adaptability",
    "Attention to Detail",
  ];

  const images = [profile1, profile2, profile3];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setActive((p) => (p + 1) % images.length), 4000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section className="bg-black text-white min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center text-blue-500 mb-16">
          About Me
        </h1>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div className="flex justify-center">
            <div className="carousel">
              <img
                src={images[active]}
                alt={`about-${active}`}
                className="w-80 h-80 rounded-2xl object-cover carousel-image"
              />
            </div>
          </div>


          <div>

            <h2 className="text-3xl font-bold mb-6">
              Hi, I'm <span className="text-blue-500">Chido</span>
            </h2>

            <p className="text-gray-300 leading-8 mb-6">
              I am a passionate Software Engineer
              with a strong interest in building
              modern, responsive, and user-friendly
              web applications.
            </p>

            <p className="text-gray-300 leading-8 mb-6">
              Throughout my learning journey, I have gained
              experience with HTML, CSS, JavaScript, React,
              Tailwind CSS, TypeScript, Git, GitHub, Python,
              and REST APIs.
            </p>



          </div>

        </div>

        <div className="mt-20">

          <h2 className="text-4xl font-bold text-center text-blue-500 mb-10">
            My Strengths
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {strengths.map((strength, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-blue-500 rounded-xl p-6 text-center hover:bg-blue-500 hover:text-black transition duration-300"
              >
                <h3 className="text-xl font-semibold">
                  {strength}
                </h3>
              </div>
            ))}

          </div>

        </div>

      
        <div className="mt-20">

          <h2 className="text-4xl font-bold text-center text-blue-500 mb-10">
            Education
          </h2>

          <div className="bg-gray-900 border border-blue-500 rounded-xl p-8">

            <h3 className="text-2xl font-bold">
              Uncommon.org Bootcamp
            </h3>

            <p className="text-blue-500 mt-2">
              Software Development
            </p>

            <p className="text-gray-400 mt-2">
              2026
            </p>

            <p className="text-gray-300 mt-5 leading-7">
              Learned software engineering fundamentals including
              HTML, CSS, JavaScript, React, TypeScript, Python,
              Git, GitHub, APIs, responsive design, and collaborative
              development.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;