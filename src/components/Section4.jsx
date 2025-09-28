import { WhiteButton} from "./utility/Button";

const Section4 = () => {
    return (
        <div className=" bg-orange-600 section4 flex flex-col md:flex-row md:justify-between md: items-center gap-10 w-full px-[30px]   py-[70px]  md:px-[200px]">
            <h1 className="text-[50px] text-center md:text-start text-gray-100 md:w-[50%]">Simplify how your team works today.</h1>
            <WhiteButton />


        </div>
    );
}

export default Section4;