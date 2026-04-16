import React from 'react';
import { FaStarHalfStroke } from 'react-icons/fa6';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDb } from '../../Utilities/dataStoreDb';
import Swal from 'sweetalert2'



const BookDetails = () => {
    const { id } = useParams();
    const newId = parseInt(id);
    const books = useLoaderData();
    const singleBook = books.find(book => book.bookId === newId)

    const { author, bookName, image, rating, tags, category, publisher, review, yearOfPublishing,
        totalPages, } = singleBook;
    const handleAddToReadList = id => {

        addToStoreDb(id)
    }
    return (
        <div className=" flex flex-col md:flex-row  shadow-sm my-10 p-10">
            <figure className='w-full lg:w-1/2 flex-1 bg-gray-200 rounded-2xl p-15'>
                <img className=' rounded-2xl'
                    src={image}
                    alt="Movie" />
            </figure>
            <div className=" flex-1 px-15">
                <h2 className="card-title text-4xl my-5 font-bold">{bookName}</h2>
                <p className='text-2xl text-gray-600 font-bold'>By: {author}</p>
                <div className="divider"></div>
                <p className='text-2xl font-bold ny-5'>{category}</p>
                <div className="divider"></div>
                <div className="card-actions ">
                    <p>Review: {review}</p>
                    <div className='flex mt-5 gap-5 justify-around'>
                        {
                            tags.map(t => <p className='bg-gray-50 text-green-500 rounded-3xl font-bold px-3 py-2'>{t}</p>)
                        }
                    </div>

                </div>
                <div className="divider"></div>
                <p>Number of Pages: {totalPages}</p>
                <p>Publishers: {publisher}</p>
                <p>Year of Publishing:{yearOfPublishing}</p>
                <p className='flex items-center gap-1 '>Rating: {rating}<FaStarHalfStroke /></p>
                <div className='flex gap-5 mt-10'>
                    <button onClick={() => handleAddToReadList(id)} className='btn '>Read</button>
                    <button className='btn btn-accent '>Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;