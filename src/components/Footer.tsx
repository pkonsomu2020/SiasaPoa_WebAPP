const logo = "/SIASA%20POA_Logo.jpg";

const Footer = () => {
  return (
    <footer id="contact" className="bg-accent text-accent-foreground py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo and Tagline */}
          <div>
            <img src={logo} alt="Siasa Poa Logo" className="h-16 w-auto mb-4" />
            <p className="text-sm opacity-80">
              Siasa Nzuri, Maisha Mazuri
            </p>
            <p className="text-sm opacity-80 mt-2">
              Empowering Kenyans through civic education
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="opacity-80 hover:opacity-100 transition-opacity">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About SIASA POA
                </a>
              </li>
              <li>
                <a href="#voting" className="opacity-80 hover:opacity-100 transition-opacity">
                  Voting Guide
                </a>
              </li>
              <li>
                <a href="#leaders" className="opacity-80 hover:opacity-100 transition-opacity">
                  Leadership
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://www.iebc.or.ke/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  IEBC Official Website
                </a>
              </li>
              <li>
                <a 
                  href="https://verify.iebc.or.ke/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Verify Voter Registration
                </a>
              </li>
              <li>
                <a 
                  href="https://www.kenya.go.ke/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Kenya Government Portal
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-accent-foreground/20 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} SIASA POA. All rights reserved.</p>
          <p className="mt-2">A civic education campaign for a better Kenya 🇰🇪</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
