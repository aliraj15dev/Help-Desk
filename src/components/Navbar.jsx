import React from 'react';

const Navbar = () => {
    return (
        <>
            <nav className='bg-purple-200 py-4 shadow-lg'>
                <div className='container mx-auto flex items-center justify-between'>
                    <h2 className='text-3xl font-bold'>AR University</h2>
                    <div className='flex items-center gap-5'>
                        <ul className='flex items-center gap-3 text-xl font-semibold'>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Faculty</a></li>
                            <li><a href="#">Students</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                        <button className='bg-purple-500 p-2 text-2xl text-white rounded-lg cursor-pointer'>+ New Assignment</button>
                    </div>
                </div>

            </nav>
        </>
    );
};

export default Navbar;