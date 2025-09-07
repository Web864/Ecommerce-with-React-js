import React from 'react'
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom'

interface props{
    ShowButton?: Boolean;
    link?: String;
    className?: String;
}

const LinkButton = ({ShowButton,link,className}: props)=>   {
    const newClassName = twMerge(
        "bg-darkText/80 hover:bg-darkText text-whiteText py-2.5 px-6 rounded-fill flex items-center gap-2 duration-200",
        className
    );
  return 
    <Link to = {link ? link : "/Featured Products"} className={className}>
        {showButton && <FaArrowLeft />}</Link>
  
};

export default LinkButton