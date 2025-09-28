import { useState } from "react";
import { Button2 } from "./Button";
import Facebook from "../../Resources/images/icon-facebook.svg"
import Youtube from "../../Resources/images/icon-youtube.svg"
import Twitter from "../../Resources/images/icon-twitter.svg"
import Pinterest from "../../Resources/images/icon-pinterest.svg"
import Instagram from "../../Resources/images/icon-instagram.svg"
import Logo from "../../Resources/images/logo.svg"



// const List = ({show}) => {
//     // // const [isOpen, setIsOpen] = useState(false);
//     // show = false;

//     return (
//         <>
//             {(show) && (
//             <ul className="flex flex-col md:flex-row lg:flex-row gap-10 lg:w-full md:bg-transparent lg:bg-transparent md:w-full absolute top-[15%] right-[5%] p-10 rounded-[20px] bg-white z-20 w-[90%] justify-center items-center">
//                 <li><a href="#" className="text-[25px] text-[hsl(228,39%,23%)] font-semibold">Pricing</a></li>
//                 <li><a href="#" className="text-[25px] text-[hsl(228,39%,23%)] font-semibold">Product</a></li>
//                 <li><a href="#" className="text-[25px] text-[hsl(228,39%,23%)] font-semibold">About us</a></li>
//                 <li><a href="#" className="text-[25px] text-[hsl(228,39%,23%)] font-semibold">Careers</a></li>
//                 <li><a href="#" className="text-[25px] text-[hsl(228,39%,23%)] font-semibold">Community</a></li>
//             </ul>
//             )}
//         </>
//     );
// }


const List = ({ show }) => {
  return (
    <ul
      className={`
        flex-col gap-10 items-center font-semibold
        md:flex md:flex-row md:gap-8 md:static md:w-auto md:bg-transparent md:p-0 md:rounded-none
        ${show 
          ? "flex absolute top-[15%] right-[5%] p-10 rounded-[20px] bg-white z-20 w-[90%]" 
          : "hidden md:flex"}
      `}
    >
      <li>
        <a href="#" className="text-[25px] md:text-[25px] text-[hsl(228,39%,23%)]">Pricing</a>
      </li>
      <li>
        <a href="#" className="text-[25px] md:text-[25px] text-[hsl(228,39%,23%)]">Product</a>
      </li>
      <li>
        <a href="#" className="text-[25px] md:text-[25px] text-[hsl(228,39%,23%)]">About us</a>
      </li>
      <li>
        <a href="#" className="text-[25px] md:text-[25px] text-[hsl(228,39%,23%)]">Careers</a>
      </li>
      <li>
        <a href="#" className="text-[25px] md:text-[25px] text-[hsl(228,39%,23%)]">Community</a>
      </li>
    </ul>
  );
};

export default List;


const FooterList = () => {
    return (
        <div className="flex flex-row  justify-center gap-25 w-full md:gap-25px md:justify-between md:w-[30%] ">
            <ul className="flex flex-col  md:flex-col gap-5 ">
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">Home</a></li>
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">Pricing</a></li>
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">Product</a></li>
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">About us</a></li>
                
            </ul>

            <ul className="flex flex-col md:flex-col gap-5 ">
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">Careers</a></li>
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">Community</a></li>
                <li className=""><a href="#" className="text-[15px] text-gray-100 font-semibold hover:text-orange-600">Privacy Policy</a></li>
            </ul>
            
        </div>
    );
}

const Input = () => {
    return (
        <div className="flex flex-row gap-5">
            <input type="text" placeholder="Updates in your inbox" className="bg-gray-100 rounded-[20px] p-[10px]"/>
            <Button2 />
        </div>
    );
}

const FooterImages = () => {
    return (
        <div className="flex flex-row gap-5 w-full justify-center">
            <img src={Facebook} alt="" className="w-[8%] md:w-[6%]" />
            <img src={Youtube} alt="" className="w-[8%] md:w-[6%]" />
            <img src={Twitter} alt="" className="w-[8%] md:w-[6%]"/>
            <img src={Pinterest} alt="" className="w-[8%] md:w-[6%]" />
            <img src={Instagram} alt="" className="w-[8%] md:w-[6%]"/>
        </div>
    );
}


const LogoImage = () => {
    return (
        <div className="flex flex-col items-center gap-[40px]">
            <img src={Logo} alt="Logo" className="w-[100%] md:w-[100%] h-auto  invert brightness-0"/>
            <p className="text-[13px] text-gray-500 lg:hidden">Copyright 2020. All Rights Reserved </p>
        </div>
    );
}


export {List, FooterList, Input, FooterImages, LogoImage};


