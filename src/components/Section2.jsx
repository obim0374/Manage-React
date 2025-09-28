import { Sec2Utility } from "./utility/Sec2Utility";

const Section2 = () => {
    return (
        <div className="section2 flex flex-col md:flex md:flex-row md:justify-between  w-full mb-[70px] px-[20px] py-[50px] md:px-[150px] md:py-[50px]">
            <div className="flex flex-col gap-10   items-center md:items-start w-full p-[20px]">
                <h1 className="text-[50px] md:text-[50px] font-bold text-[hsl(228,39%,23%)] leading-[1.2] w-[100%] md:w-[80%] ">What’s different about Manage?</h1>
                <p className="text-[20px] text-[hsl(225,7%,78%)] w-[100%] md:w-[55%] text-center md:text-start leading-[1.5]">Manage provides all the functionality your team needs, without the complexity. Our software is tailor-made for modern digital product teams.</p>
            </div>


            <Sec2Utility/>
        </div>
    );
}

export default Section2;