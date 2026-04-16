import React from 'react';
import { FaStarHalfStroke } from 'react-icons/fa6';
import { Link } from 'react-router';

const Book = ({ book }) => {
    
    const { author, bookName, image, bookId, rating, tags, category } = book;

    return (
        <Link to={`/bookDetails/${bookId}`}>
        <div className="card bg-base-100  border border-gray-200 p-6 hover:scale-105 hover:border-purple-500">
            <figure className='bg-gray-200 rounded-2xl p-4'>
                <img className='h-[166px]'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className='flex mt-5 justify-around'>
                {
                    tags.map(t=><p className='bg-gray-50 text-green-500 rounded-3xl font-bold px-3 py-2'>{t}</p>)
                }
            </div>
            <div className="card-body">
                <h2 className="card-title">{bookName}</h2>
                <p>By: {author}</p>
                <div className=" flex pt-5 border-t border-dashed my-5">
                    <p>{category}</p>
                    <p className='flex items-center gap-1 justify-end'>{rating}<FaStarHalfStroke /></p>
                </div>
            </div>
        </div>
        </Link>
    );
};

export default Book;