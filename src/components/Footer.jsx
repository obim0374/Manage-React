import { FooterList } from "./utility/list";
import { Input } from "./utility/list";
import { FooterImages } from "./utility/list";
import { LogoImage } from "./utility/list";

const Footer = () => {
    return (
        <div className="footer flex flex-col items-center md:flex-row-reverse md:justify-between md:items-start gap-10 bg-[hsl(227,51%,15%)] px-[30px] py-[40px] md:px-[120px] md:py-[70px]  w-full ">
            
            <div className=" md:flex md:flex-col md:items-center  md:gap-20">
                <Input />
                <p  className="hidden md:block md:text-[13px] md:text-gray-400">Copyright 2020. All Rights Reserved</p>

            </div>
            <FooterList/>
            <div className="flex flex-col gap-10 items-center w-[100%] md:w-[30%] md:flex-col-reverse md:gap-25">
                <FooterImages />
                <LogoImage />
                
            </div>


        </div>
        
    )
}

export default Footer;