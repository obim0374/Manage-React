import { Button } from "./utility/Button";
import { Sec3Utility } from "./utility/Sec3Utility";

const Section3 = () => {
    return (
        <div className="section3 flex flex-col items-center w-full gap-20  p-[20px] mb-[50px] ">
            <h1 className="text-[45px] text-center text-[hsl(228,39%,23%)] font-bold">What they've said</h1>
            <Sec3Utility  />
            <Button/>
        </div>
    );
}

export default Section3;