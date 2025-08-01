import React from 'react';

const About = () => {
  return (
    <>
      <h1 className="text-center my-5 text-4xl sm:text-5xl text-blue-700">
        About
      </h1>

      <div className="flex justify-center px-4 sm:px-10 text-center text-white">
        <h4 className=" primary max-w-4xl text-base sm:text-lg">
          The Information Technology (IT) Department is the backbone of our
          institution's digital infrastructure. Our mission is to provide
          robust, secure, and innovative technological services that enhance the
          learning, teaching, and administrative experiences of our students,
          faculty, and staff. <br />
          Our dedicated team is passionate about technology and strives to
          create a digitally enabled environment that supports academic
          excellence and operational efficiency.
        </h4>
      </div>

      <section className="flex flex-col justify-center  sm:ml-80 mt-12 p-5 sm:p-10 bg-stone-900 text-white rounded-xl text-base sm:text-lg max-w-4xl">

        <h3 className="text-xl text-blue-600 mb-3">🔍 What We Do:</h3>
        <ul className="list-disc pl-5">
          <li>Share useful tech blogs, materials, and guides</li>
          <li>Support faculty with classroom tech and tools</li>
          <li>
            Enable students to submit assignments and access digital content
            easily
          </li>
        </ul>

        <p className="mt-4">
          We believe in innovation, collaboration, and constant improvement. If
          it's tech-related, we’re here to make it better — smarter, faster, and
          easier.
        </p>

        <p className="mt-2 italic text-center text-yellow-700">
          “Empowering education through technology.”
        </p>
      </section>
    </>
  );
};

export default About;
