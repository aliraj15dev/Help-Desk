import React from 'react';

const Review = ({review}) => {

    return (
        <div className='bg-gray-200 p-5 space-y-3 rounded-xl'>
            <img className='max-w-[100px] rounded-full' src={review.userImg} alt="" />
            <h3 className='text-4xl font-bold'>{review.requestedBy}</h3>
            <div className='flex justify-between'>
                <h2 className='text-2xl font-bold'>{review.subject}</h2>
                <div className='flex gap-3'>
                    <h2 className='text-xl font-semibold'>{review.priority}</h2>
                    <h2 className='text-xl font-semibold'>{review.status}</h2>
                </div>
            </div>
            <p className='text-xl'>{review.description}</p>

        </div>
    );
};

export default Review;