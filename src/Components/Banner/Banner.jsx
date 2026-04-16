import React from 'react';
import BookImg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className="hero bg-base-200 rounded-2xl mb-10">
            <div className="hero-content flex-col lg:flex-row-reverse p-16 ">
                <img
                    src={BookImg}
                    className=" rounded-lg shadow-2xl"
                />
                <div className='space-y-10'>
                    <h1 className="text-5xl font-bold ">Books to freshen up your bookshelf</h1>
                    
                    <button className="btn bg-green-500 text-white font-bold rounded-lg">View The List</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;