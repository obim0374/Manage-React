import Anisha from '../../Resources/images/avatar-anisha.png';
import Ali from '../../Resources/images/avatar-ali.png';
import Richard from '../../Resources/images/avatar-richard.png';
import Shanai from '../../Resources/images/avatar-shanai.png';

const Sec3Utility = () => {
    const data = [
        { 
            // image: {Anisha},
            name: "Anisha Li",
            comment: "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”"
        }, 


        {
            // image: {Ali},         
            name: "Ali Bravo",
            comment: "“We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.”"
        }, 

        {
            // image: {Richard},         
            name: "Richard Watts",
            comment: "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”"
        }, 

        {
            // image: {Shanai},         
            name: "Shanai Gough",
            comment: "“Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive.”"
        }]; 
    return (
        <div className='sec3-util flex flex-col md:flex-row items-center justify-center gap-30 md:gap-8 w-full '>
            <SecHolder 
                image={Anisha} 
                name={data[0].name} 
                comment={data[0].comment} 
            />
    
            <SecHolder 
                image={Ali} 
                name={data[1].name} 
                comment={data[1].comment} 
            />
    
            <SecHolder 
                image={Richard} 
                name={data[2].name}
                comment={data[2].comment} 
            />
    
            <SecHolder 
                image={Shanai} 
                name={data[3].name} 
                comment={data[3].comment} 
            />
        </div>  
        
    );
}

export { Sec3Utility };


const SecHolder = ({ image, name, comment }) => {
    return (
        <div className='sec3-holder bg-[hsla(225,11%,93%,1)] flex flex-col  items-center w-[100%] md:w-[100%]  gap-10 md:gap-5 p-[20px] md:p-[10px] '>
            <img src={image} alt=""  className='mt-[-50px] w-[25%] md:w-[20%]'/>
            <p className='text-[20px] text-[hsl(228,39%,23%)] font-bold '>{name}</p>
            <p className='text-[18px] md:text-[15px] text-[hsl(225,2%,63%)] w-[90%] md:w-[100%] md:text-center leading-[1.7] '>{comment}</p>
        </div>
    );
}