/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Works } from "./components/Works";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white selection:bg-[#dca570] selection:text-black font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Works />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
