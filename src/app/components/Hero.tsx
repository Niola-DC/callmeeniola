
import React from "react";
import Link from "next/link";
import { ThemeProps } from "../types";
import { Download } from "lucide-react";

export default function Hero({ isDarkMode }: ThemeProps) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">{/* optional emoji or image */}</div>

        <h1
          className={`text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent ${
            isDarkMode
              ? "bg-gradient-to-r from-amber-400 to-yellow-500"
              : "bg-gradient-to-r from-amber-600 to-yellow-600"
          }`}
        >
          Hi, I&apos;m Eniola Fanegan.
        </h1>

        <p
          className={`text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          A self-taught frontend web developer 💻 passionate about transforming concepts 💡
          into sleek, interactive designs 🎨⚡
        </p>

       <div className="mt-8 flex flex-col gap-4 justify-center items-center sm:flex-row sm:gap-6">
  {/* View Projects */}
  <Link
    href="#projects"
    className={`w-full sm:w-auto text-center px-6 py-3 rounded-lg transition font-medium ${
      isDarkMode
        ? "bg-amber-600 hover:bg-amber-700 text-white"
        : "bg-amber-600 hover:bg-amber-700 text-white"
    }`}
  >
    View Projects
  </Link>

  {/* Contact Me */}
  <Link
    href="#contact"
    className={`w-full sm:w-auto text-center px-6 py-3 border rounded-lg transition font-medium ${
      isDarkMode
        ? "border-amber-400 text-amber-400 hover:bg-amber-900/30"
        : "border-amber-600 text-amber-600 hover:bg-amber-100"
    }`}
  >
    Contact Me
  </Link>

  {/* Download CV */}
  <a
    href="/CV_Eniola-C-Fanegan.pdf"
    download="Eniola_Fanegan_CV.pdf"
    className={`w-full sm:w-auto text-center flex justify-center items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
      isDarkMode
        ? "bg-gray-800 hover:bg-gray-700 text-amber-400"
        : "bg-gray-100 hover:bg-gray-200 text-amber-700"
    }`}
  >
    <Download size={18} />
    Download CV
  </a>
</div>

      </div>
    </section>
  );
}


















// import React from 'react';
// import Link from 'next/link';
// import { ThemeProps } from '../types';

// export default function Hero({ isDarkMode }: ThemeProps) {
//   return (
//     <section id='home' className="min-h-screen flex items-center justify-center px-6">
//       <div className="max-w-4xl mx-auto text-center">
//         <div className="mb-6">
//           {/* <span className="text-6xl">✨</span> */}
//         </div>
//         <h1 className={`text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent ${
//           isDarkMode
//             ? 'bg-gradient-to-r from-amber-400 to-yellow-500'
//             : 'bg-gradient-to-r from-amber-600 to-yellow-600'
//         }`}>
//           Hi, I&apos;m Eniola Fanegan.
//         </h1>
//         <p className={`text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto ${
//           isDarkMode ? 'text-gray-300' : 'text-gray-700'
//         }`}>
//           A self-taught frontend web developer 💻 passionate about transforming concepts 💡 
//           into sleek, interactive designs 🎨⚡
//         </p>
//         <div className="mt-8 flex gap-4 justify-center">
//           <Link 
//             href="#projects" 
//             className={`px-6 py-3 rounded-lg transition ${
//               isDarkMode
//                 ? 'bg-amber-600 hover:bg-amber-700'
//                 : 'bg-amber-600 hover:bg-amber-700 text-white'
//             }`}
//           >
//             View Projects
//           </Link>
//           <Link 
//             href="#contact" 
//             className={`px-6 py-3 border rounded-lg transition ${
//               isDarkMode
//                 ? 'border-amber-400 hover:bg-amber-900/30'
//                 : 'border-amber-600 hover:bg-amber-100'
//             }`}
//           >
//             Contact Me
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }