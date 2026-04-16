import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBooks } from '../../Utilities/dataStoreDb';
import Book from '../../Components/Books/Book';

const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const books = useLoaderData();


    useEffect(() => {
        const idString = getStoredBooks();
        const convertedId = idString.map(id => parseInt(id))
        const myReadList = books.filter(book => convertedId.includes(book.bookId));
        setReadList(myReadList)
    }, [])

    const [sort, setSort] = useState('')
    const handleSort=(type)=>{
        setSort(type);
        if(type==="pages"){
            const sortedByPage = [...readList].sort((a,b)=>a.totalPages-b.totalPages);
            setReadList(sortedByPage);
        }
        if(type==="ratings"){
            const sortedByRatings = [...readList].sort((a,b)=>b.rating-a.rating);
            setReadList(sortedByRatings);
        }
    }

    return (
        <div>
        <h1 className='text-3xl text-center bg-gray-200 py-5 rounded-2xl'>Books</h1>
                <div className="dropdown dropdown-bottom dropdown-center flex justify-center my-10">
                    <div tabIndex={0} role="button" className="btn m-1  bg-green-500 text-white font-bold rounded-lg">Sort By {sort? sort : ''} ⬇️</div>
                    <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a onClick={()=>handleSort("pages")}>Pages</a></li>
                        <li><a onClick={()=>handleSort("ratings")}>Ratings</a></li>
                    </ul>
                </div>
        <Tabs>
            <TabList>
                <Tab>Read Books</Tab>
                <Tab>Wish List</Tab>
            </TabList>

            <TabPanel>
                
                <div className='flex flex-col space-y-10 p-10'>
                    {
                        readList.map(book => <Book key={book.bookId} book={book}></Book>)
                    }
                </div>
            </TabPanel>
            <TabPanel>
                <h2>Any content 2</h2>
            </TabPanel>
        </Tabs>
        </div>
    );
};

export default ReadList;