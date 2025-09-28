import { Button } from "./utility/Button";
import Illustration from "../Resources/images/illustration-intro.svg"

const Section1 = () => {
    return (
        <div className="section1 flex flex-col-reverse md:flex md:flex-row items-center w-full md:justify-between  gap-20 p-[20px]  ">
            <div className="sect-txt flex flex-col items-center gap-5 w-[100%] md:w-[40%] md:items-start md-justify-center  ">
                <h1 className="text-[50px] md:text-[55px] items-center font-bold  border-amber-100 text-[hsl(228,39%,23%)] w-full leading-[1.2] md:j ]">Bring everyone together to build better products.</h1>
                <p className="text-[20px] text-[hsl(225,7%,78%)] w-[70%] leading-[1.7]">Manage makes it simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.</p>
                <Button/>
            </div>

            <div className="sect-img w-full md:w-[60%] ">
                <img src={Illustration} alt="" className=" w-[100%] md:w-[85%]" />
            </div>  
        </div>
    );  
}

export default Section1;