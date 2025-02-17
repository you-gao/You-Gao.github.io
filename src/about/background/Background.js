import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, useEffect } from "react";
import "./Background.css";
import React from "react";
gsap.registerPlugin(ScrollTrigger);

export default function Scene(visible_var) {
  const component = useRef();
  const slider = useRef();
  const visible_str = visible_var.visible_var;
  console.log(visible_str);

  const initializeAnimations = () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    const panel_length = document.querySelectorAll('.apanel').length;
    const panels = document.querySelectorAll('.apanel');
    const end_percent = window.innerWidth <= 700 ? "+=20%" : "+=100%";
    console.log(end_percent);
    console.log(window.innerWidth);
    panels.forEach((panel, i) => {
      ScrollTrigger.create({
        trigger: panel,
        start: "top top", 
        end: "end_percent",
        pin: true, 
        pinSpacing: true,  
        scrub: 1,
        snap: {
          snapTo: 1 / (panel_length*2 - 1), // Snap to each panel
          duration: { min: 0.2, max: 0.5 }, // Duration range for the snap animation
          ease: "power1.inOut" // Easing function for the snap animation
        }
      });
      ScrollTrigger.refresh();

      if (i === 0) {
        gsap.fromTo(
          panel.querySelector("#name"),
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: "power2",
            scrollTrigger: {
              trigger: panel.querySelector("#name"),
              start: "top 70%",
              toggleActions: "play none play reverse",
            },
          }
          
        );
      } else {
        gsap.fromTo(
          panel.querySelector("#name"),
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: "power2",
            scrollTrigger: {
              trigger: panel,
              start: "top center",
              end: "bottom",
              scrub: true,
            },
          }
        );
      }
      });

      // -- heading 2 animations --
      gsap.utils.toArray(".apanel").forEach((panel, i) => {
        const ulElements = panel.querySelectorAll(".under-center h2");
        ulElements.forEach((h2) => {
          if (i === 0) {
            gsap.fromTo(
              h2,
              {
                opacity: 0,
              },
              {
                opacity: 1,
                duration: 1,
                delay: 0.5,
                ease: "power2",
                scrollTrigger: {
                  trigger: h2,
                  start: "top bottom",
                  end: "bottom top",
                  toggleActions: "play none play reverse",
                },
              }
            );
          }
        else {
          gsap.fromTo(
            h2,
            {
              opacity: 0,
            },
            {
              opacity: 1,
              duration: 1,
              delay: 0.5,
              ease: "power2",
              scrollTrigger: {
                trigger: panel,
                start: "top center",
                end: "bottom",
                scrub: true,
              },
            }
          );
        }

        // -- list animations --
        const liElements = panel.querySelectorAll(".under-center li");
        const endValue = window.innerWidth <= 700 ? "" : "+=100%";
        if (i === 0) {
          liElements.forEach((li, i) => {
            gsap.fromTo(
              li,
              {
                opacity: 0,
                x: 100 + i * 100,
              },
              {
                opacity: 1,
                x: 0,
                duration: 2,
                delay: 0.2,
                ease: "power2",
                scrollTrigger: {
                  trigger: li,
                  start: "top 70%",
                  toggleActions: "play none play reverse",
                },
              }
            );
          });
        }
        else if (window.innerHeight < 800) {
          console.log("small screen");
          liElements.forEach((li, i) => {
            gsap.fromTo(
              li,
              {
                opacity: 0,
                x: 100 + i * 100,
              },
              {
                opacity: 1,
                x: 0,
                duration: 2,
                delay: 0.2,
                ease: "power2",
                scrollTrigger: {
                  trigger: panel,
                  start: "top-=50 top",
                  scrub: false,
                  toggleActions: "play none none none",
                },
              }
  
            );
          });
        } else {
          liElements.forEach((li, i) => {
            gsap.fromTo(
              li,
              {
                opacity: 0,
                x: 100 + i * 100,
              },
              {
                opacity: 1,
                x: 0,
                duration: 2,
                delay: 0.2,
                ease: "power2",
                scrollTrigger: {
                  trigger: panel,
                  start: "top",
                  end: "center",
                  scrub: true,
                  toggleActions: "play reverse play reverse",
                },
              }
  
            );
          });
        }
        });

        // for each panel get the class middle-top-img and add a fade from top
        const middleTopImg = panel.querySelector(".middle-top-img");
        gsap.fromTo(
          middleTopImg,
          {
            opacity: 0,
            y: -100,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2",
            scrollTrigger: {
              trigger: panel,
              start: "top center",
              end: "bottom",
              toggleActions: i === panels.length - 1 ? "play none play reverse" : "play none play reverse", // Conditional toggleActions
            },
          }
        );

        // for each panel get the class middle-left-rotated-img and add a fade from left
        const middleLeftRotatedImg = panel.querySelector(".middle-left-rotated-img");
        gsap.fromTo(
          middleLeftRotatedImg,
          {
            opacity: 0,
            x: -100,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2",
            scrollTrigger: {
              trigger: panel,
              start: "top center",
              end: "bottom",
              toggleActions: i === panels.length - 1 ? "play none play reverse" : "play none play reverse", // Conditional toggleActions

            },
          }
        );

        // for each panel get the class middle-right-rotated-img and add a fade from right
        const middleRightRotatedImg = panel.querySelector(".middle-right-rotated-img");
        gsap.fromTo(
          middleRightRotatedImg,
          {
            opacity: 0,
            x: 100,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2",
            scrollTrigger: {
              trigger: panel,
              start: "top center",
              end: "bottom",
              toggleActions: i === panels.length - 1 ? "play none play reverse" : "play none play reverse", // Conditional toggleActions
            },
          }
        );

        // for each panel get the class middle-bottom-img and add a fade from bottom
        const middleBottomImg = panel.querySelector(".middle-bottom-img");
        gsap.fromTo(
          middleBottomImg,
          {
            opacity: 0,
            y: 100,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2",
            scrollTrigger: {
              trigger: panel,
              start: "top center",
              end: "bottom",
              toggleActions: i === panels.length - 1 ? "play none play reverse" : "play none play reverse", // Conditional toggleActions

            },
          }
        );
    }, slider);
  };

  // first panel refs
  useEffect(() => {
   // for all panels, select the classes with id="name" and add a fade in

    initializeAnimations();

    const handleResize = () => {
      initializeAnimations();
    };
    const mediaQuery = window.matchMedia('(min-width: 768px)'); // Adjust the width as per your mobile breakpoint

    if (mediaQuery.matches) {
      window.addEventListener('resize', handleResize);
      
    window.onbeforeunload = function () {
      window.scrollTo(0, 0);
    }
    
    window.addEventListener('load', function() {
      ScrollTrigger.refresh();
    });
    }


  return () => {
    document.querySelectorAll('.apanel').forEach(panel => panel.remove());
    if (mediaQuery.matches) {
      window.removeEventListener('resize', handleResize);
    }
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    window.scrollTo(0, 0);
  };
}, []);

  return (
    <div style={{visibility: visible_str}}>
      
      
      <section id="x" class="apanel">
        <img className="middle-top-img" src="uva_banner.png" />
        <img className="middle-left-rotated-img" src="uva_cav.png" />
        <img className="middle-right-rotated-img" src="uva_cs.jpg" />
        <img className="middle-bottom-img" src="desk.png" />
        <div className="overlay-text-down">Scroll v</div>
        <table className="center">
          <td>
          <div style={{marginRight:"10px", color:"grey"}}>i am a: </div>
          </td>
          <td style={{border: "3px solid black"}}>
          <div id="name" style={{marginLeft:"10px",marginRight:"10px"}}>Student</div>
          </td>
        </table>
        <div className="under-center">
          <h2 style={{textAlign:"center"}}>Relevant Information:</h2>
          <ul style={{marginTop: "-25px"}}>
            <li>CS & GDS Majors</li>
            <li>DS Minor</li>
            <li>1 1/2 More Years.....</li>
          </ul>
        </div>
      </section>

      <section id="x" class="apanel">
        <a href="https://www.yelp.com/collections/user?userid=xft100yz_n8JnvN8MUxSlw" target="_blank">
            <img className="middle-top-img" style={{height: "20%", width: "25%", top: "5%", left:"39%"}} src="yelp_t.png" />
        </a>
        <img className="middle-left-rotated-img" style={{transform: "rotate(0deg)", width: "20%", height: "35%", left:"12.5%"}} src="rice.png" />
        <img className="middle-right-rotated-img" style={{transform: "rotate(30deg)", width: "25%", height: "35%", left:"65%"}} src="mango4.png" />
        <img className="middle-bottom-img" src="eating.png" />
        <table className="center">
          <td>
          <div style={{marginRight:"10px", color:"grey"}}>i am a: </div>
          </td>
          <td style={{border: "3px solid black"}}>
          <div id="name" style={{marginLeft:"10px",marginRight:"10px"}}>Foodie</div>
          </td>
        </table>
        <div className="under-center">
          <h2 style={{textAlign:"center"}}>Recent Places Went:</h2>
          <ul style={{marginTop: "-25px"}}>
            <li>Thai Cuisine & Noodle House</li>
            <li>Umma&#39;s</li>
            <li>Seoul Korean BBQ</li>
          </ul>
        </div>
      </section>

      <section id="x" class="apanel">
      <img className="middle-top-img" style={{height: "20%", width: "50%", top: "5%", left:"25%"}} src="pokeballs.png" />
      <img className="middle-left-rotated-img" style={{transform: "rotate(0deg)", left:"17%"}} src="kirby.png" />
      <img className="middle-right-rotated-img" style={{transform: "scaleX(-1)", left:"67.5%"}} src="sonic.png" />
      <img className="middle-bottom-img" src="gaming.png" />

        <table className="center">
          <td>
          <div style={{marginRight:"10px", color:"grey"}}>i am a: </div>
          </td>
          <td style={{border: "3px solid black"}}>
          <div id="name"  style={{marginLeft:"10px",marginRight:"10px"}}>Gamer</div>
          </td>
        </table>
        <div className="under-center">
          <h2 style={{textAlign:"center"}}>Favorite Games ATM:</h2>
          <ul style={{marginTop: "-25px"}}>
            <li>Civilization 5</li>
            <li>Roblox</li>
            <li>Pokemon Showdown</li>
          </ul>
        </div>
      </section>

      <section class="apanel">
      <a href="https://www.goodreads.com/user/show/183098989-you-gao" target="_blank">
      <div className="middle-top-img" 
      style={{ justifyContent: "left", alignItems: "left", position: "absolute", width: "100%", left: "0", textAlign: "center", fontSize: "30px", fontWeight: "600", whiteSpace: "nowrap"}}>
  "[                   ] -- insert reflective and deep quote"
      </div>
      </a>
      <img className="middle-left-rotated-img" style={{height: "40%", transform: "rotate(0deg)", left:"17%"}} src="bookie.jpg" />
      <img className="middle-right-rotated-img" style={{height: "40%", left:"68%"}} src="luffy.png" />
      <img className="middle-bottom-img" src="reading.png" />

        <table className="center">
          <td>
          <div style={{marginRight:"10px", color:"grey"}}>i am a: </div>
          </td>
          <td style={{border: "3px solid black"}}>
          <div id="name" style={{marginLeft:"10px",marginRight:"10px"}}>Reader</div>
          </td>
        </table>
        <div className="under-center">
          <h2 style={{textAlign:"center"}}>Planned Reads:</h2>
          <ul style={{marginTop: "-25px"}}>
            <li>The Great Gatsby</li>
            <li>The Art of Computer Programming</li>
            <li>The Fifth Discipline</li>
          </ul>
        </div>
      </section>

      <section class="apanel">
      <img className="middle-top-img" style={{height: "10%", width: "40%", top: "12.5%", left:"32.5%"}} src="pen.png" />
      <img className="middle-left-rotated-img" style={{transform: "rotate(0deg)", left:"17%"}} src="notepad.png" />
      <img className="middle-right-rotated-img" style={{transform: "rotate(15deg) scaleX(-1)", left:"70%", top:"25%"}} src="thought.png" />

      <img className="middle-bottom-img" src="blogging.png" />
        <table className="center">
          <td>
          <div style={{marginRight:"10px", color:"grey"}}>i am a: </div>
          </td>
          <td style={{border: "3px solid black"}}>
          <div id="name" style={{marginLeft:"10px",marginRight:"10px"}}>Blogger</div>
          </td>
        </table>
        <div className="under-center">
          <h2 style={{textAlign:"center"}}>Latest Ponderings:</h2>
          <ul style={{marginTop: "-25px"}}>
            <li>Next-Level Pomodoro</li>
            <li>Bad Design</li>
            <li>Pragmatic Programmer</li>
          </ul>
        </div>
      </section>

      <section id="x" class="apanel">
      <img className="middle-top-img" style={{height: "10%", top: "10%"}} src="forkbomb.png" />
      <img className="middle-left-rotated-img" style={{transform: "rotate(0deg)", left:"17.5%"}} src="arch.png" />
      <img className="middle-right-rotated-img" style={{transform: "scaleX(-1)", left:"67.5%"}} src="gnu.png" />
      <img className="middle-bottom-img" src="developer.png" />

        <table className="center">
          <td>
          <div style={{marginRight:"10px", color:"grey"}}>i am a: </div>
          </td>
          <td style={{border: "3px solid black"}}>
          <div id="name" style={{marginLeft:"10px",marginRight:"10px"}}>Developer</div>
          </td>
        </table>
        <div className="under-center">
          <h2 style={{textAlign:"center"}}>Current Interests:</h2>
          <ul style={{marginTop: "-25px"}}>
            <li>Distributed Systems</li>
            <li>Operating Systems</li>
            <li>Linux Kernel</li>
          </ul>
        </div>
        
      </section>

    </div>
  );
}
