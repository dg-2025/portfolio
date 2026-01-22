"use client";

import React from "react";
import "./style.css";

const Hero = () => {
    return (
        <div className="container-hero" id="inicio">
            <video
                autoPlay
                muted
                loop
                className="video-fundo"
            >
                <source src="/videos/blackhole.webm" type="video/webm" />
            </video>
        </div>
    );
};

export default Hero;