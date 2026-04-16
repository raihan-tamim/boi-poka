import Swal from 'sweetalert2'
 import {  toast } from 'react-toastify';

const getStoredBooks = () => {
    const storeBookStr = localStorage.getItem("readList");

    if (storeBookStr) {
        const storeBookData = JSON.parse(storeBookStr);
        return storeBookData;
    }
    else {
        return [];
    }
}

const addToStoreDb = (id) => {
    const storeData = getStoredBooks();
    if (storeData.includes(id)) {
        toast('You have already added this before')
    }
    else {
        storeData.push(id)
        const newData = JSON.stringify(storeData);
        localStorage.setItem("readList", newData);
        Swal.fire({
            title: "Marked as read successfully",
            icon: "success",
            draggable: true
        });
    }
}

export { addToStoreDb, getStoredBooks }