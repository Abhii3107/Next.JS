import Script from "next/script";

import React from "react";
import Image from "next/image";
import { RiArrowDropDownLine } from "react-icons/ri";
import { RiMenuLine, RiCloseLine } from "react-icons/ri";
function Navbar() {
  return (
    <>
      <header className=" bg-blue-400 sticky top-0  z-50  max-w-7xl mx-auto rounded-full ">
        {/* desktop menu */}
        <section className="  mx-auto rounded-full hidden md:grid grid-cols-[auto_1fr_auto] items-center ">
          <div className=" px-10">
            <Image
              src="/logo.png"
              alt="logo"
              height={500}
              width={500}
              className="w-25 h-10"
            ></Image>
          </div>
          <nav className="">
            <li className="flex gap-20 items-center justify-center">
              <ul className="">
                <details className="relative [&[open]_.arrow]:rotate-180">
                  <summary className="flex cursor-pointer list-none items-center gap-1">
                    Product
                    <span className="arrow transition-transform duration-200">
                      <RiArrowDropDownLine />
                    </span>
                  </summary>

                  <div className="absolute left-0 top-full mt-3 rounded-xl bg-white p-6 shadow-lg w-[30rem]">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold">Analytics</h4>
                        <p className="text-sm text-gray-500">
                          Track performance insights
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold">Automation</h4>
                        <p className="text-sm text-gray-500">
                          Automate workflows easily
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold">Integrations</h4>
                        <p className="text-sm text-gray-500">
                          Connect your favorite tools
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold">Security</h4>
                        <p className="text-sm text-gray-500">
                          Enterprise-grade protection
                        </p>
                      </div>
                    </div>
                  </div>
                </details>
              </ul>
              <ul> About</ul>
              <ul> contact</ul>
            </li>
          </nav>
          <div className="px-5">
            <button className="bg-indigo-900 rounded-full text-center px-5 py-2 text-white">
              Book Demo
            </button>
          </div>
        </section>

        <section className="md:hidden px-4 py-3">
          <div className="flex items-center justify-between">
            <Image
              src="/logo.png"
              alt="logo"
              width={120}
              height={40}
              className="h-8 w-auto"
            />

            <details className="relative group">
              <summary className="list-none cursor-pointer">
                <span className="block group-open:hidden">
                  <RiMenuLine size={26} />
                </span>
                <span className="hidden group-open:block">
                  <RiCloseLine size={26} />
                </span>
              </summary>

              <div className="absolute  top-full mt-4  rounded-xl bg-white shadow-lg overflow-hidden right-20">
                <nav className="flex flex-col divide-y">
                  <details className="group [&[open]_.arrow1]:rotate-180">
                    <summary className="flex items-center justify-between px-4 py-4 cursor-pointer list-none">
                      <span>Product</span>
                      <span className=" arrow1 transition-transform duration-200">
                        <RiArrowDropDownLine size={22} />
                      </span>
                    </summary>

                    <ul className="flex flex-col bg-gray-50">
                      <li className="px-6 py-3">Analytics</li>
                      <li className="px-6 py-3">Automation</li>
                      <li className="px-6 py-3">Integrations</li>
                      <li className="px-6 py-3">Security</li>
                    </ul>
                  </details>

                  <a href="/about" className="px-4 py-4">
                    About
                  </a>

                  <a href="#" className="px-4 py-4">
                    Contact
                  </a>
                </nav>
              </div>
            </details>
          </div>
        </section>
      </header>

     <Script id="close-dropdowns" strategy="afterInteractive">
        {`
          document.addEventListener("click", (e) => {
            document.querySelectorAll("details[open]").forEach((details) => {
              if (!details.contains(e.target)) {
                details.removeAttribute("open");
              }
            });
          });
        `}
      </Script>
    </>
  );
}

export default Navbar;
