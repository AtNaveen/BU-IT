import React from 'react'

const Home = () => {
  return (
    <>
      {/* Prevent horizontal overflow */}
      <div className="w-full overflow-x-hidden px-4">

        {/* Header */}
        <div className='text-center my-10'>
          <h1>
            <span className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-yellow-500'>WELCOME</span>
          </h1>
          <h1 className='text-xl sm:text-2xl md:text-3xl text-red-500'>TO</h1>
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-blue-700'>DEPARTMENT OF IT</h1>
        </div>

        {/* Description */}
        <div className='flex justify-center text-center'>
          <h5 className='text-white text-base sm:text-lg md:text-xl max-w-4xl break-words'>
            The Information Technology (IT) Department plays a vital role in empowering the digital infrastructure of our institution.
            From maintaining computer labs and networks to providing technical support for students and faculty,
            the IT Department ensures smooth, secure, and efficient use of technology across the campus.
          </h5>
        </div>

        {/* YouTube video */}
        <div className="flex justify-center my-10">
          <iframe
            title="YouTube video"
            className='w-full sm:w-4/5 md:w-2/3 lg:w-1/2 h-64 sm:h-80 md:h-96'
            src="https://www.youtube.com/embed/lpKXPv1_NMU?start=217"
            allowFullScreen
          ></iframe>
        </div>

        {/* Info Boxes */}
        <div className='flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-10 mx-4 my-10 bg-stone-700 p-6 rounded-3xl'>
          <div className='w-full sm:w-64 h-40 sm:h-64 bg-stone-900 flex justify-center items-center text-xl sm:text-2xl rounded-2xl text-white'>
            Staff Details
          </div>
          <div className='w-full sm:w-64 h-40 sm:h-64 bg-stone-900 flex justify-center items-center text-xl sm:text-2xl rounded-2xl text-white'>
            Syllabus
          </div>
          <div className='w-full sm:w-64 h-40 sm:h-64 bg-stone-900 flex justify-center items-center text-xl sm:text-2xl rounded-2xl text-white'>
            Achievements
          </div>
        </div>

        {/* Footer */}
        <div className='text-white h-auto py-6 flex flex-col justify-center items-center mx-2 bg-stone-700 rounded-3xl text-center'>
          <h1>Tamil Nadu, Coimbatore Marudhamalai road</h1>
          <h1>helpdesk@gmail.com</h1>
          <h1>0000 0000</h1>
          <p className='mt-6'>Website is created by Naveen on 2025</p>
        </div>

      </div>
    </>
  )
}

export default Home;
