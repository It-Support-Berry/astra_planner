import React from "react";
import myImage from './berry.jpg';
import './sidebar.css';
import Image from 'next/image';

export default function Logo() {
    return (
        <div className="logo">
            <div className="logo-icon">
                <Image
                    className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff] dark:invert"
                    src={myImage}
                    priority
                    alt="logo-berry"
                >
                </Image>
            </div>
        </div>
    );
};