window.addEventListener("load", ()=>{


    const tl = gsap.timeline();


    tl.from(".logo",{

        y:-80,
        opacity:0,
        duration:1,
        ease:"power3.out"

    })


    .from("nav a",{

        y:-30,
        opacity:0,
        stagger:.2,
        duration:.7,
        ease:"power3.out"

    })


    .from(".hero h1",{

        scale:.5,
        opacity:0,
        duration:1.2,
        ease:"back.out(1.7)"

    })


    .from(".hero p",{

        y:40,
        opacity:0,
        duration:.8

    })


    .from("#enterVault",{

        scale:0,
        opacity:0,
        duration:.8,
        ease:"back.out"

    });



});