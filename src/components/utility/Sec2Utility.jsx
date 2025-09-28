import { NumberList } from "./Button";

const Sec2Utility = () => {
    const items = [
        {   
            number: "01",
            title: "Track company-wide progress",
            description: "See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way down to the smallest of details. Never lose sight of the bigger picture again."

        }, 
        {
            number: "02",
            title: "Advanced built-in reports",
            description: "Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed."
        }, 
        {
            number: "03",
            title: "Everything you need in one place",
            description: "Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution."
        }]; // Placeholder for multiple items
    return (
          
        <div className="sec2-util flex flex-col gap-20 md:flex-col md:gap-10 md:justify-center md:items-start md:align-top w-full ">
            <Review 
                title={items[0].title} 
                description={items[0].description} 
                number={items[0].number} 
            />

            <Review 
                title={items[1].title} 
                description={items[1].description} 
                number={items[1].number} 
            />

            <Review 
                title={items[2].title} 
                description={items[2].description} 
                number={items[2].number} 
            />
        </div>

    );
}

export { Sec2Utility };

const Review = ({ title, description, number }) => {
    return (
        <div>
            <div className="flex flex-row gap-10 items-center bg-orange-100 md:bg-transparent rounded-[50px_0_0_50px] w-full ]">
                <NumberList number={number} />
                <p className=" text-[20px] md:text-[25px] text-[hsl(228,39%,23%)] font-bold">{title}</p>
            </div>

            <div className="md:flex md:flex-row md:gap-25">
                <p className="hidden md:block md:invisible">k</p>
                <p className="text-[18px] text-[hsl(225,7%,78%)] w-[90%] md:w-[60%] leading-[1.7] mt-5">{description}</p>
            </div>
        </div>
    );
}

