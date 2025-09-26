const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(" Message sent successfully!");
    e.target.reset();
  };

  return (
    <section id="contacts" className="bg-[#10161d] py-26 px-6 ">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2
          className="text-4xl font-bold mb-8 "
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-md bg-gray-800 text-white "
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-md bg-gray-800 text-white "
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full p-3 rounded-md bg-gray-800 text-white "
          />

          <button
            type="submit"
            className=" bg-goldish text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-500 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
