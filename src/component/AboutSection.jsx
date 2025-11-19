import React from "react";

export default function AboutSection() {
    return (
        <div className="mysushi grid md:grid-cols-2 grid-cols-1 items-center gap-20 pt-20 md:pt-32" id="About"> 
                    <div className="box md:order-1 order-2"> 
                        <img src="/mysushi.png" alt="Our Sushi" className='lg:w-[500px] w-[400px] md:m-0 mx-auto' />
                    </div>
                    <div className="box md:order-2 order-1">
                        <h1 className='lg:text-5xl/tight text-3xl font-medium mb-7'>
                            Mulai Ada Sejak Tahun 2008 <span className='font-bold text-sky-400 underline'>Panda Sushi</span>
                        </h1>
                        <p className='text-base/loose'>Panda Sushi yang tidak pernah mengecewakan perut pelanggannya</p>
                    </div>
                </div>
    )
}