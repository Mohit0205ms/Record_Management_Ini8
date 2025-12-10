import DocumentMaintainer from "@/components/DocumentMaintainer";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="pt-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="max-w-7xl mx-auto">
        <Navbar/>
        <DocumentMaintainer/>
      </div>
    </div>
  );
}
