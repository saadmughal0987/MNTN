import Logo from "../../assets/Logo/Logo.svg";

const Footer = () => {
  return (
    <footer className="bg-[#10161d] text-white pt-60 pb-7 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <img src={Logo} alt="MNTN Logo" className="h-8 w-auto mb-4" />
            <p className="text-gray-400 text-left">
              Your ultimate guide to hiking adventures. Explore the mountains
              and beyond with MNTN.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="text-gray-400 hover:text-goldish transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#why-choose-us"
                  className="text-gray-400 hover:text-goldish transition"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#contacts"
                  className="text-gray-400 hover:text-goldish transition"
                >
                  Contacts
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-gray-400">Email: m.saad.dev1@gmail.com</p>
            <p className="text-gray-400">Phone:+92-326-850-9330</p>
            <p className="text-gray-400">Address: Pakistan , Lahore</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} MNTN. All rights reserved. 
          </p>
          <p className="text-gray-500 mt-2">
            A Concept by {" "}
            <a
              href="https://saad-portfolio-tau.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-goldish hover:underline"
            >
              Muhammad Saad
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
