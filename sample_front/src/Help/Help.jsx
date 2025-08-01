import React from 'react'

const Help = () => {
  return (
    <div className="w-full px-4 max-w-screen-lg mx-auto">
      <h2 className='text-center my-5 text-3xl sm:text-4xl md:text-5xl text-blue-700'>Help & Support</h2>

      {/* Login */}
      <section className="flex flex-col justify-center mx-4 sm:mx-10 my-6 p-6 sm:p-10 bg-stone-900 rounded-xl">
        <h3 className='text-lg sm:text-xl text-blue-600'>🔑 How to Login?</h3>
        <p className='mt-3 text-sm sm:text-base text-white'>
          Use your registered email and password on the login page. If you have forgotten your password,
          please contact the department admin for assistance.
        </p>
      </section>

      {/* Assignments */}
      <section className="flex flex-col justify-center mx-4 sm:mx-10 my-6 p-6 sm:p-10 bg-stone-900 rounded-xl">
        <h3 className='text-lg sm:text-xl text-blue-600'>📂 How to Submit Assignments?</h3>
        <p className='mt-3 text-sm sm:text-base text-white'>
          Go to the student dashboard, select the assignment, choose your file, and click on the submit button.
          Ensure your file is in the correct format (PDF, DOCX) and within the deadline.
        </p>
      </section>

      {/* Announcements */}
      <section className="flex flex-col justify-center mx-4 sm:mx-10 my-6 p-6 sm:p-10 bg-stone-900 rounded-xl">
        <h3 className='text-lg sm:text-xl text-blue-600'>📢 How to View Announcements?</h3>
        <p className='mt-3 text-sm sm:text-base text-white'>
          Announcements are visible on both the student and staff dashboards. Please check regularly
          for updates on schedules, deadlines, and other important information.
        </p>
      </section>

      {/* Contact */}
      <section className="flex flex-col justify-center mx-4 sm:mx-10 my-6 p-6 sm:p-10 bg-stone-900 rounded-xl">
        <h3 className='text-lg sm:text-xl text-blue-600'>❓ Still need help?</h3>
        <p className='mt-3 text-sm sm:text-base text-white'>
          Please contact the IT department at <strong>itdept@gmail.com</strong> or visit the contact page
          to submit your query. We are here to assist you!
        </p>
      </section>
    </div>
  )
}

export default Help;
