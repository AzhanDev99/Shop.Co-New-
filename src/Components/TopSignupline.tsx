import { useState } from "react";
import CrossVector from "../assets/Projectimages/CrossVector.png";


function TopSignupline() {
  const [showsignup, setShowsignup] = useState(true);
  return (
    <>
      {showsignup && (
        <div className='w-full bg-black h-[38px] capitalize text-white center text-[12px] md:text[16px] lg:text-[20px] '>
          <h1>Welcome to our store enjoy shopping. </h1>
          <img
            className='w-4 h-4 lg:w-5 lg:h-5 absolute lg:right-[108px] right-7 cursor-pointer  '
            src={CrossVector}
            alt='close'
            onClick={() => setShowsignup(false)}
          />
        </div>
      )}
    </>
  );
}

export default TopSignupline;
