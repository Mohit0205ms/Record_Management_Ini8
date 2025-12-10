"use client"
import { images } from "@/assets";
import Image from "next/image";

const Navbar = () => {
  return (
    <div className="w-full h-16 md:h-20 bg-[#F0F8FF] flex justify-between items-center px-4 md:px-5 rounded-t-xl">
      <div>
        <span className="text-lg md:text-2xl text-black font-bold">Patient Document Portal</span>
      </div>
      <div>
        <Image
          src={images.emptyProfile}
          alt="empty_profile"
          width={40}
          height={40}
          className="md:w-[50px] md:h-[50px] rounded-full"
        />
      </div>
    </div>
  )
}

export default Navbar;
