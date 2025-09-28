const Button = () => {
    return (
        <button className=' bg-orange-600  text-[15px] px-[20px] py-[10px] md:px-[30px] md:py-[15px] rounded-full text-gray-100 '>
            Get Started
        </button>
    );
}

const WhiteButton = () => {
    return (
        <button className=' bg-gray-100 text-[15px] px-[20px] py-[10px] rounded-full text-orange-600 '>
            Get Started
        </button>
    );
}

const Button2 = () => {

    return (
        <button className=" bg-orange-600 px-[30px] py-[10px] rounded-full text-gray-100 hover:bg-white hover:text-orange-600 transition-all duration-300 ease-in-out">
            Go
        </button>
    )
}

const NumberList = ({number}) => {

    return (
        <p className="text-[20px] text-[hsl(225,22%,93%)] px-[25px] py-[5px] bg-orange-600 rounded-[30px]">
            {number}
        </p>
    );
}

export { Button, Button2, NumberList, WhiteButton };