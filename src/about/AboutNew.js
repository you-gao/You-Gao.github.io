import Navbar from '../navbar/Navbar';
import './About.css';
import React, { useState, useEffect, useRef } from 'react';
import Select from 'react-select';
import gsap from 'gsap';   


function AboutNew() {
    const [numFound, setNumFound] = useState(0);
    const [discoveredOptions, setDiscoveredOptions] = useState(new Set());
    const [selectedOption, setSelectedOption] = useState(null);

    const allOptions =  [
        { value: 'Student', label: 'Student' },
        { value: 'Programmer', label: 'Programmer' },
        { value: 'Designer', label: 'Designer' },
        { value: 'Blogger', label: 'Blogger' },

        { value: 'Gamer', label: 'Gamer' },
        { value: 'Reader', label: 'Reader' },
        // { value: 'Foodie', label: 'Foodie' },
        // { value: 'Collector', label: 'Collector' },
        // { value: 'Keeb', label: 'Keeb' },
        // { value: 'Melophile', label: 'Melophile' }
    ]

    const optionContent = {
        Student: <StudentInfo selectedOption={selectedOption} />,
        Programmer: <ProgrammerInfo selectedOption={selectedOption} />,
        Designer: <DesignerInfo selectedOption={selectedOption} />,
        Blogger: <BloggerInfo selectedOption={selectedOption} />,
        Gamer: <GamerInfo selectedOption={selectedOption} />,
        Reader: <ReaderInfo selectedOption={selectedOption} />,
        // Foodie: <FoodieInfo selectedOption={selectedOption} />,
        // Collector: <CollectorInfo selectedOption={selectedOption} />,
        // Keeb: <KeebInfo selectedOption={selectedOption} />,
        // Melophile: <MelophileInfo selectedOption={selectedOption} />
    }

    // Custom filter function that allows searching hidden options
    const filterOption = (option, inputValue) => {
        // Always show already discovered options
        if (discoveredOptions.has(option.value)) {
            return option.label.toLowerCase().includes(inputValue.toLowerCase());
        }
        
        // For undiscovered options, only show if they match the search exactly
        if (inputValue && option.label.toLowerCase().includes(inputValue.toLowerCase())
        && option.label.toLowerCase()[0] === inputValue.toLowerCase()[0]) {
            return true;
        }
        
        return false;
    };

    // Handle when user selects an option
    const handleChange = (selectedOption) => {
        setSelectedOption(selectedOption);
        
        if (selectedOption && !discoveredOptions.has(selectedOption.value)) {
            setDiscoveredOptions(prev => new Set([...prev, selectedOption.value]));
            setNumFound(prev => prev + 1);
        }
    };

    useEffect(() => {
        const initialDiscovered = allOptions.slice(0, 4).map(option => option.value);
        setDiscoveredOptions(new Set(initialDiscovered));
        setNumFound(initialDiscovered.length);
    }, []);

    return (
        <section className="about-new">
            <Navbar />
            <div className="container mb-3">
                <div className="d-flex align-items-end justify-content-between mb-2">
                    <div className="input-container">
                        <h4 className="inline-label">I am a: </h4>
                        <Select
                            options={allOptions}
                            placeholder="GUESS"
                            className="select-size"
                            isSearchable={true}
                            filterOption={filterOption}
                            onChange={handleChange}
                            value={selectedOption}
                            isClearable={true}
                        />
                    </div>

                    <h5 style={{ margin: "0px" }}> {numFound}/{allOptions.length} Discovered</h5>
                    <h5 className="hide-on-small" style={{ margin: "0px" }}>{"∑"}Identities = A Person</h5>
                </div>
                <div className="d-flex info-container">
                    {selectedOption ? (
                        optionContent[selectedOption.value]
                    ) : (
                        <BaseInfo selectedOption={null} />
                    )}
                </div>
            </div>
        </section>
    );
}

export default AboutNew;

function BaseInfo({ selectedOption }) {
    const test = useRef(null);
    const picture = useRef(null);
    const picturetxt = useRef(null);
    const p1 = useRef(null);
    const p2 = useRef(null);
    const p3 = useRef(null);
    const p4 = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set([test.current, picture.current, picturetxt.current, p1.current, p2.current, p3.current, p4.current], 
            { opacity: 0 });
        gsap.set(test.current, { x: 50 });
        gsap.set([picture.current, picturetxt.current], { y: 20 });
        gsap.set([p1.current, p2.current, p3.current, p4.current], { y: 20 });

        // Create timeline animations
        tl.to(test.current, { duration: 1, x: 0, opacity: 1, ease: "power2.out" })
          .to(p1.current, { duration: 1.25, y: 0, opacity: 1, ease: "power2.out" }, "-=0.5")
          .to(p2.current, { duration: 1.25, y: 0, opacity: 1, ease: "power2.out" }, "-=0.5")
          .to(p3.current, { duration: 1.25, y: 0, opacity: 1, ease: "power2.out" }, "-=0.5")
          .to(p4.current, { duration: 1.25, y: 0, opacity: 1, ease: "power2.out" }, "-=0.5")
          .to([picture.current, picturetxt.current], { duration: 1.5, y: 0, opacity: 1, ease: "power2.out" }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
            <div className='col-md-5 mx-4 mt-4'>
                <h3 ref={test}>About Me</h3>
            </div>

            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "80vh", overflowY: "auto", }}>
                <div className='col-md-5'>
                    <p ref={p1}>I thought long about how to design this section.</p>
                </div>

                <div className='col-md-5'>
                    <p ref={p2}>The short gist is that I am a 4th year student at the University of Virginia studying Computer Science and Global Studies (an odd combo). I have a blog. I like making things. And do many other things in my spare time.</p>
                </div>

                <div className='col-md-5'>
                    <p ref={p3}>Career-wise, I enjoy technology and programming, specifically the operations side of things. I've done internships with the role titles: "Platform"/"DevOps" Engineer, which at this point mean the same thing. I like solving for those kinds of problems.</p>
                </div>
                <div className='col-md-5'>
                    <p ref={p4}>If you want to know more "about me", detailed information can be found by selecting or guessing an identity from the dropdown!</p>
                </div>

                <div className='col-md-5'>
                    <img 
                    ref={picture}
                    src="/mspaint.png"
                    alt="MS Paint rendition of logo"
                    className='img-fluid mx-2 mt-4 mb-4'
                    ></img>
                    <figcaption className="text-center" ref={picturetxt}>(ms paint rendition of logo)</figcaption>
                </div>

            </div>
        </div>
    );
}

function StudentInfo({ selectedOption }) {
    const studentRef = useRef(null);
    const contentRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set(studentRef.current, { x: 50, opacity: 0 });
        gsap.set(contentRefs.current, { y: 30, opacity: 0 });

        // Create timeline animations
        tl.to(studentRef.current, { duration: 1, x: 0, opacity: 1, ease: "power2.out" })
          .to(contentRefs.current, { 
              duration: 0.8, 
              y: 0, 
              opacity: 1, 
              ease: "power2.out",
              stagger: 0.2 
          }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
            <div className='col-md-5 mx-4 mt-4'>
                <h3 ref={studentRef}>University of Virginia</h3>
            </div>
            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "80vh", overflowY: "auto", }}>

                <div className="col-md-5 mt-2" ref={el => contentRefs.current[0] = el}>
                    <p style={{ marginTop: 0 }}>
                        I am a 4th-year student at the University of Virginia with majors in Computer Science and Global Studies and a minor in Data Science.
                    </p>
                </div>
                <div className="col-md-5" ref={el => contentRefs.current[1] = el}>
                    <p style={{ marginTop: 0 }}>
                        I've grown to like the place quite a bit during my time here and have made some fond memories on campus. Our terrible dining halls, constant construction, and humid summers are just some examples.
                    </p>
                </div>
                <div className="col-md-5" ref={el => contentRefs.current[2] = el}>
                    <p style={{ marginTop: 0 }}>
                        The coursework has been fun and rewarding. I never knew what I wanted to do going in, but I think I have a knack for programming. Some of my favorites include: "Defense Against the Dark Arts", "Compilers", & "Cloud Computing".
                    </p>
                </div>

                <div className="col-md-5 mb-2" ref={el => contentRefs.current[3] = el}>
                <img
                    src="https://media.gettyimages.com/id/1244775713/photo/the-university-of-virginia-campus-is-seen-on-october-12-2022-in-charlottesville-virginia.jpg?s=612x612&w=0&k=20&c=VRUMfWg7mcsIaaZ6lOnAGXsIBA45egeyP3X3TW-T9z4="
                    alt="University of Virginia"
                    className="img-fluid mt-5 mb-3"
                    style={{ height: "auto", borderRadius: "8px", objectFit: "cover" }}
                    caption="University of Virginia"
                />
                <figcaption className="text-center">University of Virginia (Front of Rotunda?)</figcaption>
                </div>
              
            </div>
        </div>
    );
}

function ProgrammerInfo({ selectedOption }) {
    const programmerRef = useRef(null);
    const contentRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set(programmerRef.current, { y: -50, opacity: 0 });
        gsap.set(contentRefs.current, { y: 30, opacity: 0 });

        // Create timeline animations
        tl.to(programmerRef.current, { duration: 1, y: 0, opacity: 1, ease: "power2.out" })
          .to(contentRefs.current, { 
              duration: 0.8, 
              y: 0, 
              opacity: 1, 
              ease: "power2.out",
              stagger: 0.15 
          }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
            <div className="col-4 mx-4 mt-4">
                <h3 ref={programmerRef}>Programming</h3>
            </div>

            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "80vh", overflowY: "auto", }}>

                <div className="col-md-5 mt-2" ref={el => contentRefs.current[0] = el}>
                    <p style={{ marginTop: 0 }}>
                        I derive intrinsic joy from writing software that does cool things, often broken, sometimes useful things. 
                    </p>
                    <p>
                        I'm also close to neurotic about wanting to understand how everything works "under the hood".
                    </p>

                    <p>
                        I think it's the combination of those two traits that makes me a pretty effective programmer. In other words, I like to design things and make them work.
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[1] = el}>
                    <p>
                        Browse some of <a href="/#/projects" target="_blank" rel="noreferrer">my projects</a> :D.
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[2] = el}>
                    <p>
                        My current career path is <a href="https://www.youtube.com/watch?v=rXPpkzdS-q4" target="_blank" rel="noreferrer">this</a>.
                    </p>
                </div>
          
                <div className="col-md-5 d-flex flex-column justify-content-center" ref={el => contentRefs.current[3] = el}>
                    <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=You-Gao&hide=Jupyter%20Notebook&layout=compact"
                        alt="Programming Languages"
                        className="img-fluid"
                        style={{ height: "250px", borderRadius: "8px", objectFit: "scale-down" }}
                        caption="Programming Languages"
                    />
                    <p>
                        In terms of languages, I mainly use Python, C++, and JavaScript for most of my stuff. I've been exposed to the most common ones, but those 3 are just the ones I end up reaching for when needed. 2025 is the year that I pick up Rust and Go.
                    </p>
                </div>

            </div>
        </div>
    );
}

function DesignerInfo({ selectedOption }) {
    const titleRef = useRef(null);
    const contentRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set(titleRef.current, { x: -30, opacity: 0 });
        gsap.set(contentRefs.current, { y: 30, opacity: 0 });

        // Create timeline animations
        tl.to(titleRef.current, { duration: 1, x: 0, opacity: 1, ease: "power2.out" })
          .to(contentRefs.current, { 
              duration: 0.8, 
              y: 0, 
              opacity: 1, 
              ease: "power2.out",
              stagger: 0.2 
          }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
            <div className="col-4 mx-4 mt-4">
                <h3 ref={titleRef}>Designing</h3>
            </div>

            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "80vh", overflowY: "auto", }}>

                <div className="col-md-5 mt-2" ref={el => contentRefs.current[0] = el}>
                    <p style={{ marginTop: 0 }}>
                        Good design to me is understanding what being human is and creating artifacts to further that purpose. I by no means do it as a career, but I'm of the belief that everyone finds joy in making and creating.
                    </p>

                    <p>
                        Theoretically, this means I enjoy studying phenomenology and empirical psychology, which I do, to some extent... Both of these disciplines inform my designs, besides making things and living of course.
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[1] = el}>
                    <p>
                        Anyhow, I take joy in making things that are 1. carefully crafted and 2. enjoyed.
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[2] = el}>
                    <p>
                        I enjoy minimalism, but I'm intrigued by other aesthetics as well.
                    </p>
                </div>

                <div ref={el => contentRefs.current[3] = el}>
                    <img
                        src="https://cdn.prod.website-files.com/67917634287e7dee937a9dd3/679a3e025c4156ee25dbf851_DT-2-3-activities.svg"
                        alt="Designing Activities"
                        className="img-fluid mb-3"
                        style={{ borderRadius: "8px", objectFit: "scale-down" }}
                    />
                </div>
            </div>
        </div>
    );
}

function BloggerInfo({ selectedOption }) {
    const titleRef = useRef(null);
    const contentRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set(titleRef.current, { x: -30, opacity: 0 });
        gsap.set(contentRefs.current, { y: 30, opacity: 0 });

        // Create timeline animations
        tl.to(titleRef.current, { duration: 1, x: 0, opacity: 1, ease: "power2.out" })
          .to(contentRefs.current, { 
              duration: 0.8, 
              y: 0, 
              opacity: 1, 
              ease: "power2.out",
              stagger: 0.2 
          }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
                <div className="col-4 mx-4 mt-4">
                    <h3 ref={titleRef}>Blogging</h3>
                </div>
            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "70vh", overflowY: "auto", }}>

                <div className="col-md-5 mt-2" ref={el => contentRefs.current[0] = el}>
                    <p style={{ marginTop: 0 }}>
                        I have a <a href="https://blog.yougao.dev/">blog</a>; I started it about 2 years ago over the summer to review some of the books I was reading at the time. 
                    </p>

                    <p>
                        Over time, it has evolved to be much more than book reviews. I now write about a variety of topics that interest me, including technology, design, and personal development.
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[1] = el}>
                    <p>
                        I don't write as often as I would like, but I try to get something out every month or so.
                    </p>

                    <p>
                        "Any blog post then was written because it contained ideas that were interesting, perplexing, maybe, usually existential, or funny; enough so that it warranted me spending time to write about it."
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[2] = el}>
                    <iframe
                        src="https://blog.yougao.dev/"
                        title="You Gao's Blog"
                        style={{ border: "none", width: "100%", height: "50vh" }}
                    />
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[3] = el}>
                    <p>
                    </p>
                </div>

                <div className="col-md-5" ref={el => contentRefs.current[4] = el}>
                    <p>
                    </p>
                </div>
            </div>
        </div>
    );
}

function GamerInfo({ selectedOption }) {
    const titleRef = useRef(null);
    const contentRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set(titleRef.current, { x: -30, opacity: 0 });
        gsap.set(contentRefs.current, { y: 30, opacity: 0 });

        // Create timeline animations
        tl.to(titleRef.current, { duration: 1, x: 0, opacity: 1, ease: "power2.out" })
          .to(contentRefs.current, { 
              duration: 0.6, 
              y: 0, 
              opacity: 1, 
              ease: "power2.out",
              stagger: 0.1 
          }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
            <div className="col-4 mx-4 mt-4">
                <h3 ref={titleRef}>Gaming</h3>
            </div>

            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "70vh", overflowY: "auto", }}>

                <div className="col-md-5 mt-2" ref={el => contentRefs.current[0] = el}>
                    <p>
                        Consoles Owned: PSP, GBA, NDS, N3DS, Wii, Switch, & PC. I was never a true "console" gamer. 
                    </p>

                    <p>
                        I've always been a gamer at heart. My first memory of gaming was playing Landlord on QQ in like 2008 (I was 4 at the time). Since then, I've played an enumerable amount of games as shown. 
                    </p>
                </div>

                <div className='col-md-5' style={{ textAlign: "center" }} ref={el => contentRefs.current[1] = el}>
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/en/7/70/DigimonMastersLogo.jpg" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        DMO was the first MMORPG I ever touched. Now remembered as a hollow pay-to-win experience, it was truly S-tier garbage. It did teach me all the important lessons about MMOs though.
                    </p>
                </div>

                <div className='col-md-5' style={{ textAlign: "center" }} ref={el => contentRefs.current[2] = el}>
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/en/5/5f/Tf2_standalonebox.jpg" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        TF2 was my first stomping ground on Steam. I have around 500+ hours on this game, 80% spent on community game modes that I greatly enjoyed.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[3] = el}>
                    <img 
                        src="https://cdn2.steamgriddb.com/logo/1042ee016ad60422f90a4a82ddd9fa40.png" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        Maplestory, the game that invented loot-boxes and became infamous as being the first "Korean Grind Game". I played this when I was younger and it's private server scene growing up. I'm very sure this is the game that built my willpower for mindless grinding.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[4] = el}>
                    <img 
                        src="https://www.clipartmax.com/png/middle/249-2494864_roblox-logo-0-roblox-logo-2015.png" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ height: "15vh", display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        Roblox has gained at least 5 orders of magnitude in popularity since I played it. It was and still is a decent platform for games, but definitely not game developers.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[5] = el}>
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/en/f/fa/Elsword_logo.png" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ height: "20vh", display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        Yet another MMO that I played for a while.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[6] = el}>
                    <img 
                        src="https://images.seeklogo.com/logo-png/53/2/counter-strike-2-logo-png_seeklogo-534313.png" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ height: "20vh", display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        CSGO, now CS 2, was one of those formative games that changed people. Thankfully, not me. I have around 500+ hours in it though and it is still a great game.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[7] = el}>
                    <img 
                        src="https://images.seeklogo.com/logo-png/41/1/valorant-logo-png_seeklogo-411191.png" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ height: "15vh", display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        Valorant took up most of my time during high-school. I like CS more.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[8] = el}>
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/en/7/7d/Guilty_Gear_Strive.jpg" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{ display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        The fighting game genre is near and dear to me. Guilty Gear Strive in particular is a masterpiece. Thank everything for Daisuke Ishiwatari.
                    </p>
                </div>

                <div className='col-md-5 mt-3' style={{ textAlign: "center" }} ref={el => contentRefs.current[9] = el}>
                    <img 
                        src="https://images.seeklogo.com/logo-png/48/2/teamfight-tactics-logo-png_seeklogo-487286.png" 
                        className="img-fluid mb-3"
                        alt="Gaming Screenshot"
                        style={{  height: "15vh", display: "block", marginLeft: "auto", marginRight: "auto" }}
                    />
                    <p>
                        I am obsessed with Teamfight Tactics. I've played it since Set 1 and I'm still playing the newest sets. I also put this in replacement of saying I play League.
                    </p>
                </div>

                <div className='col-md-5 mt-3' ref={el => contentRefs.current[10] = el}>
                    <p>
                        I'm sure I have missed a lot of titles (like mobile games) I've played, but I think the ones that I spent the most time on were displayed.
                    </p>
                </div>

            </div>
        </div>
    );
}

function ReaderInfo({ selectedOption }) {
    const titleRef = useRef(null);
    const contentRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set(titleRef.current, { x: -30, opacity: 0 });
        gsap.set(contentRefs.current, { y: 30, opacity: 0 });

        // Create timeline animations
        tl.to(titleRef.current, { duration: 1, x: 0, opacity: 1, ease: "power2.out" })
          .to(contentRefs.current, { 
              duration: 1.5, 
              y: 0, 
              opacity: 1, 
              ease: "power2.out",
              stagger: 0.2 
          }, "-=0.5");

        // Cleanup function
        return () => {
            tl.kill();
        };
    }, [selectedOption]);

    return (
        <div className="info-content">
            <div className="col-4 mx-4 mt-4">
                <h3 ref={titleRef}>Reading Books</h3>
            </div>
            <div className="info-box d-flex flex-wrap flex-column mx-4 mt-4 mb-4" style={{ maxHeight: "70vh", overflowY: "auto", }}>

                <div className='col-md-5 mt-2' ref={el => contentRefs.current[0] = el}>
                    <p>I would say I like reading books. I like the idea of books in general. I even started a series where I would try to get through my <a href='https://blog.yougao.dev/life/clemon-series/'>school's library catalogue</a>. A series that I don't think I will end up finishing.</p>

                    <p>The main genre I read is non-fiction, specifically related to technology, design, and philosophy. Those are just the books I tend to gravitate towards and linger on. Though I have been recently sold on the lifestyle genre, i.e., cookbooks, travel, fashion.</p>
                </div>

                <div className="col-md-5" style={{ textAlign: "right" }} ref={el => contentRefs.current[1] = el}>
                    <p><strong>My 50 last read books ----&gt;</strong></p>
                </div>

                <div className="col-md-5 mb-3" ref={el => contentRefs.current[2] = el}>
                    <BookshelfWidget/>
                </div>

            </div>
        </div>
    );
}

function BookshelfWidget() {
    useEffect(() => {
        // Create and append the Goodreads script
        const script = document.createElement('script');
        script.src = "https://www.goodreads.com/review/grid_widget/183098989.You's%20bookshelf:%20read?cover_size=small&hide_link=&hide_title=true&num_books=50&order=a&shelf=read&sort=date_added&widget_id=1755835500";
        script.type = 'text/javascript';
        script.charset = 'utf-8';
        script.async = true;
        
        // Append to the widget container
        const widgetContainer = document.getElementById('gr_grid_widget_1755835500');
        if (widgetContainer) {
            widgetContainer.appendChild(script);
        }
        
        // Cleanup function to remove script when component unmounts
        return () => {
            if (widgetContainer && script.parentNode === widgetContainer) {
                widgetContainer.removeChild(script);
            }
        };
    }, []);

    return (
        <>
            <style type="text/css" media="screen">
                {`
                .gr_grid_container {
                    /* customize grid container div here. eg: width: 500px; */
                }

                .gr_grid_book_container {
                    /* customize book cover container div here */
                    float: left;
                    width: 49px;
                    height: 70px;
                    padding: 0px 0px;
                    overflow: hidden;
                }
                `}
            </style>
            <div id="gr_grid_widget_1755835500">
                {/* Show static html as a placeholder in case js is not enabled - javascript include will override this if things work */}
                <h5>
                    <a style={{ textDecoration: 'none' }} rel="nofollow" href="https://www.goodreads.com/review/list/183098989-you-gao?shelf=read&utm_medium=api&utm_source=grid_widget">my goodreads</a>
                </h5>
                <div className="gr_grid_container">
                    <div className="gr_grid_book_container"><a title="A Random Walk Down Wall Street: The Time-Tested Strategy for Successful Investing" rel="nofollow" href="https://www.goodreads.com/book/show/40242274-a-random-walk-down-wall-street"><img alt="A Random Walk Down Wall Street: The Time-Tested Strategy for Successful Investing" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1529041799l/40242274._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="On Earth We're Briefly Gorgeous" rel="nofollow" href="https://www.goodreads.com/book/show/41880609-on-earth-we-re-briefly-gorgeous"><img alt="On Earth We're Briefly Gorgeous" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1615580168l/41880609._SX50_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="A Field Guide to Getting Lost" rel="nofollow" href="https://www.goodreads.com/book/show/76479.A_Field_Guide_to_Getting_Lost"><img alt="A Field Guide to Getting Lost" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1422984723l/76479._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Pedagogy of the Opressed" rel="nofollow" href="https://www.goodreads.com/book/show/163885224-pedagogy-of-the-opressed"><img alt="Pedagogy of the Opressed" border="0" src="https://s.gr-assets.com/assets/nophoto/book/50x75-a91bf249278a81aabab721ef782c4a74.png" /></a></div>
                    <div className="gr_grid_book_container"><a title="F*ck Your Feelings: Master Your Mind, Accomplish Any Goal, and Become A More Significant Human" rel="nofollow" href="https://www.goodreads.com/book/show/38738219-f-ck-your-feelings"><img alt="F*ck Your Feelings: Master Your Mind, Accomplish Any Goal, and Become A More Significant Human" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1519507669l/38738219._SX50_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="The Presentation of Self in Everyday Life" rel="nofollow" href="https://www.goodreads.com/book/show/931984.The_Presentation_of_Self_in_Everyday_Life"><img alt="The Presentation of Self in Everyday Life" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1400075101l/931984._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="What Time is This Place?" rel="nofollow" href="https://www.goodreads.com/book/show/473434.What_Time_is_This_Place_"><img alt="What Time is This Place?" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1347318342l/473434._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Homo Ludens: A Study of the Play Element in Culture" rel="nofollow" href="https://www.goodreads.com/book/show/233221.Homo_Ludens"><img alt="Homo Ludens: A Study of the Play Element in Culture" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1388484221l/233221._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Mind, Self and Society from the Standpoint of a Social Behaviorist" rel="nofollow" href="https://www.goodreads.com/book/show/199263.Mind_Self_and_Society_from_the_Standpoint_of_a_Social_Behaviorist"><img alt="Mind, Self and Society from the Standpoint of a Social Behaviorist" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1388368928l/199263._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Ways of Seeing" rel="nofollow" href="https://www.goodreads.com/book/show/2784.Ways_of_Seeing"><img alt="Ways of Seeing" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1703328414l/2784._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="The Art of Listening" rel="nofollow" href="https://www.goodreads.com/book/show/30645.The_Art_of_Listening"><img alt="The Art of Listening" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1441144342l/30645._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Man's Search for Meaning" rel="nofollow" href="https://www.goodreads.com/book/show/4069.Man_s_Search_for_Meaning"><img alt="Man's Search for Meaning" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1535419394l/4069._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Living High and Letting Die: Our Illusion of Innocence" rel="nofollow" href="https://www.goodreads.com/book/show/1139000.Living_High_and_Letting_Die"><img alt="Living High and Letting Die: Our Illusion of Innocence" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1348890579l/1139000._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones" rel="nofollow" href="https://www.goodreads.com/book/show/40121378-atomic-habits"><img alt="Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1655988385l/40121378._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Eichmann in Jerusalem: A Report on the Banality of Evil" rel="nofollow" href="https://www.goodreads.com/book/show/52090.Eichmann_in_Jerusalem"><img alt="Eichmann in Jerusalem: A Report on the Banality of Evil" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1404513286l/52090._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Alternative Modernity: The Technical Turn in Philosophy and Social Theory" rel="nofollow" href="https://www.goodreads.com/book/show/4006375-alternative-modernity"><img alt="Alternative Modernity: The Technical Turn in Philosophy and Social Theory" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1349080558l/4006375._SX50_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Capitalist Realism: Is There No Alternative?" rel="nofollow" href="https://www.goodreads.com/book/show/6763725-capitalist-realism"><img alt="Capitalist Realism: Is There No Alternative?" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1732718088l/6763725._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Games: Agency As Art (Thinking Art)" rel="nofollow" href="https://www.goodreads.com/book/show/48765399-games"><img alt="Games: Agency As Art" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1573868663l/48765399._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Radical Candor: Be a Kickass Boss Without Losing Your Humanity" rel="nofollow" href="https://www.goodreads.com/book/show/29939161-radical-candor"><img alt="Radical Candor: Be a Kickass Boss Without Losing Your Humanity" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1482838407l/29939161._SY75_.jpg" /></a></div>
                    <div className="gr_grid_book_container"><a title="Deep Work: Rules for Focused Success in a Distracted World" rel="nofollow" href="https://www.goodreads.com/book/show/25744928-deep-work"><img alt="Deep Work: Rules for Focused Success in a Distracted World" border="0" src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1447957962l/25744928._SY75_.jpg" /></a></div>
                    <br style={{ clear: 'both' }} /><br />
                    <a className="gr_grid_branding" style={{ fontSize: '.9em', color: '#382110', textDecoration: 'none', float: 'right', clear: 'both' }} rel="nofollow" href="https://www.goodreads.com/user/show/183098989-you-gao">You Gao's favorite books »</a>
                    <noscript><br />Share <a rel="nofollow" href="/">book reviews</a> and ratings with You, and even join a <a rel="nofollow" href="/group">book club</a> on Goodreads.</noscript>
                </div>
            </div>
        </>
    );
}
