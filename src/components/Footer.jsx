import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-500 pt-10 pb-6 px-6 md:px-20 border-t border-neutral-800/60 relative overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-white text-base font-bold uppercase tracking-widest mb-1">
              Pitbull <span className="text-red-500">Club</span>
            </h3>
            <p className="text-xs text-gray-600 max-w-xs">
              Elite boxing training in the heart of Montréal.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-6 text-sm">
            <a href="#home" className="hover:text-white transition-colors duration-200">Home</a>
            <a href="#about" className="hover:text-white transition-colors duration-200">About</a>
            <a href="#training" className="hover:text-white transition-colors duration-200">Training</a>
            <a href="#pricing" className="hover:text-white transition-colors duration-200">Pricing</a>
            <a href="#contact" className="hover:text-white transition-colors duration-200">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4">
            {[
              { href: "https://facebook.com", Icon: Facebook },
              { href: "https://instagram.com", Icon: Instagram },
              { href: "https://youtube.com", Icon: Youtube },
            ].map(({ href, Icon }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border border-neutral-800 flex items-center justify-center hover:border-red-500/50 hover:text-red-500 hover:bg-red-500/10 transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom divider */}
        <div className="border-t border-neutral-900 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-700">
          <p>
            © {new Date().getFullYear()} Pitbull Club. All rights reserved.
            {/* חי — 18, vie et force. Discret, pour toujours. */}
            <span
              className="ml-1 select-none"
              style={{ color: "#0a0a0a", fontSize: "10px", fontFamily: "monospace" }}
              aria-hidden="true"
            >
              ✦18·IHS
            </span>
          </p>
          <p className="text-gray-800">
            Designed with passion in Montréal.
          </p>
        </div>
      </div>
    </footer>
  );
}
