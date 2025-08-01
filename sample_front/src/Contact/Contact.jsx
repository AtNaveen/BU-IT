const Contact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-800 p-6">
      <div className="bg-stone-900 shadow-lg rounded-xl p-10 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">Contact Us</h1>

        <div className="space-y-6 text-lg text-white">
          <div>
            <h3 className="font-semibold text-white">🏠 Address:</h3>
            <p>Department of Information Technology, <br /> Bharathiar University, Marudhamalai Road, Coimbatore, Tamil Nadu, India - 641046</p>
          </div>

          <div>
            <h3 className="font-semibold text-white">📞 Phone:</h3>
            <p>+91 00000 00000</p>
          </div>

          <div>
            <h3 className="font-semibold text-white">📧 Email:</h3>
            <p>itdept@.edu.in</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
