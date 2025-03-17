import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../navbar/Navbar';
import Background from './background/Background';

const Work = () => {
    return (
        <div className="work">
                <Navbar />
                <div className="bottom">
                    <Background />
                </div>
        </div>
    );
}

export default Work;