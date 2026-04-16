import React from 'react';
import Book from './Book';

const Books = ({bookData}) => {
    // console.log(bookData);
    return (
        <div className='my-5'>
            <h1 className="text-4xl text-center font-bold my-5">Books</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10'>
                {
                    bookData.map(book=><Book key={book.bookId} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;