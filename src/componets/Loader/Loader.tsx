import React from 'react';


interface LoaderProps {
    message: boolean,
    loaderMeg: string
}

export const Loader: React.FC<LoaderProps> = ({ message, loaderMeg }) => {
    return (
        <div className='loader'>
            <div className="leap-frog">
                <div className="leap-frog__dot"></div>
                <div className="leap-frog__dot"></div>
                <div className="leap-frog__dot"></div>
            </div>
            {
                message &&
                <div className="content">
                    <div className="text">{loaderMeg}</div>
                </div>
            }
        </div>
    )
}