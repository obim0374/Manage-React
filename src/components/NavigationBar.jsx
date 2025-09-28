import { List } from "./utility/list";
import { Button } from "./utility/Button";
import { useState } from "react";
import Logo from "../Resources/images/logo.svg"

import Ham from "../Resources/images/icon-hamburger.svg"
import Close from "../Resources/images/icon-close.svg"

const NavigationBar = () => {
    const [open, setOpen] = useState(false);



    

    return (
        <nav className="nav-bar flex flex-row gap-30 items-center  w-full  justify-between">
            <img src={Logo} alt="Logo" className="w-35 lg:w-60" />

            <List show={open} className='lg:flex'/>

            <div className="hidden md:block lg:block">
                  <Button  />      
            </div>

            <div className="md:hidden lg:hidden z-30">
                {open ? (
                    <img src={Close} alt="" onClick={() => setOpen(false)} />
                ) : (
                    <img src={Ham} alt="" onClick={() => setOpen(true)} />
                )}
            </div>

        </nav>
    )
}

export default NavigationBar;

