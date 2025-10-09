import errorAppImg from '../assets/App-Error.png'
import { Link } from 'react-router';


const AppError = () => {
    return (


        <div className='max-w-[1440px] mx-auto flex flex-col place-content-center place-items-center'>
            <img src={errorAppImg} alt="" />
            <div>
                <h2 className='text-5xl font-bold text-center pt-4'>OPPS!! APP NOT FOUND</h2>
                <p className='text-gray-400 mt-4 text-center'>The App you are requesting is not found on our system.  please try another apps</p>
            </div>
            <Link to='/' className='btn btn-first !text-white mt-8'>Go Back</Link>

        </div>


    );
};

export default AppError;