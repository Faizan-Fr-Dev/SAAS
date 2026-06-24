export default function Footer() {
  const footerLinks = [
    { name: 'Pricing', href: '#pricing' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Twitter', href: '/x.com' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'LinkedIn', href: '/www.LinkedIn.com' },
    { name: 'Contact', href: '#Contact' },
    { name: 'Refund Policy', href: '/refund-policy' },
    { name: 'GitHub', href: '/www.github.com' },
  ];

  return (
    <footer className="bg-black text-white relative overflow-hidden -mt-20">
      {/* Top Section - Brand and Links */}
      <div className="border-t-2 border-orange-500 py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start gap-8">
            {/* Left Section - Brand */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <span   className="text-black font-bold text-sm"><a href="http://localhost:5174">{"</>"}
</a></span>
                </div>
                <span className="text-xl font-semibold">FaiDev</span>
              </div>
              <div className="text-gray-400 text-sm">
                <p>Copyright © 2024 FaiDev.IO</p>
                <p>All rights reserved</p>
              </div>
            </div>

            {/* Right Section - Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-4">
              {footerLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className=" py-8 px-6 relative overflow-hidden">
        {/* Large Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h4 className="text-[8rem] sm:text-[12rem] md:text-[16rem] lg:text-[20rem] xl:text-[24rem] font-bold text-gray-900 opacity-30 select-none leading-none whitespace-nowrap">
            FAIDEV
          </h4>
        </div>
        </div>
    </footer>
  );
}