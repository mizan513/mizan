/*-----------------------------------------------------------------------------------

    Note: This is Main Js file

-----------------------------------------------------------------------------------
    ===================
    Js INDEX
    ===================
    ## Main Menu
    ## Offcanvas Overlay
    ## Preloader
    ## Sticky
    ## Magnific-popup js
    ## Slick Slider
    ## Gsap
    ## Pricing JS
    ## Process JS
    ## AOS Js
    ## Document Ready
    
-----------------------------------------------------------------------------------*/

(function($) {
    'use strict';

    //===== Windows load

    $("body").addClass("loaded");
    setTimeout(() => $("body").removeClass("loaded"), 1000);
    const tl = gsap.timeline(),
        svg = "#svg",
        curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z",
        flat  = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

    tl.to(".loader-wrap-heading .load-text, .loader-wrap-heading .cont", {
        delay: 1, y: -100, opacity: 0
    })
    .to(svg, { duration: .5, attr:{ d: curve }, ease:"power2.in" })
    .to(svg, { duration: .5, attr:{ d: flat  }, ease:"power2.out" })
    .to(".loader-wrap", { y: -1500 })
    .set(".loader-wrap", { display:"none", zIndex:-1 })
    .from("header", { y:200 }, "-=1.5")
    .from("header .container", { y:40, opacity:0 }, "-=1.2");

    
    //===== Gasp 
    
    gsap.registerPlugin(SplitText, ScrollTrigger, ScrollSmoother, ScrollToPlugin);

    // Gsap ScrollSmoother

    ScrollSmoother.create({
    smooth: 1,
    effects: true,
        smoothTouch: 0.1,
    });

    // Gsap SplitText

    if ($('.text-anm').length) {
		let staggerAmount = 0.04,
			translateXValue = 70,
			delayValue = .5,
			easeType = "power2.out",
			animatedTextElements = document.querySelectorAll('.text-anm');
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, {
				type: "chars, words"
			});
			gsap.from(animationSplitText.chars, {
				duration: 1.5,
				delay: delayValue,
				x: translateXValue,
				autoAlpha: 0,
				stagger: staggerAmount,
				ease: easeType,
				scrollTrigger: {
					trigger: element,
					start: "top 85%"
				},
			});
		});
	}
    
    //====== Navbar JS

    document.querySelectorAll(".hero-nav li").forEach(icon => {
        icon.addEventListener("click", () => {
            const target = icon.getAttribute("data-scroll");
            gsap.to(window, {
            duration: 1.2,
            scrollTo: {
                y: target
            },
            ease: "power2.out"
            });
        });
    });
    
    // Page Scroll

    document.querySelectorAll("section").forEach(sec => {
        ScrollTrigger.create({
            trigger: sec,
            start: "top center",
            end: "bottom center",
            onEnter: () => active(sec.id),
            onEnterBack: () => active(sec.id)
        });
    });
    function active(id) {
        document.querySelectorAll(".hero-nav li")
        .forEach(li => li.classList.remove("active"));
        document
        .querySelector(`.hero-nav li[data-scroll="#${id}"]`)
        ?.classList.add("active");
    }


    // Split Words
    
    const aboutBox = document.querySelector(".about-content-box .text");
    if (aboutBox) {
        const words = aboutBox.innerText.trim().split(" ");
        aboutBox.innerHTML = words
        .map(word => `<span class="word">${word}</span>`)
        .join(" ");
        gsap.to(aboutBox.querySelectorAll(".word"), {
            color: "#fff",
            stagger: { each: 0.08 },
            scrollTrigger: {
            trigger: aboutBox.closest(".about-content-box"),
            start: "top 80%",
            end: "bottom 40%",
            scrub: true
            }
        });
    }

    // Trigger Item

    $(function () {
        if ($(window).width() > 768) {

            let section = document.querySelector(".tigger-sec");

            let cards = gsap.utils.toArray(
                ".tigger-list .tigger-item"
            );

            let tiggerList = document.querySelector(".tigger-list");

            let cardHeight = cards[0].offsetHeight;
            let stickDistance = cardHeight * (cards.length - 1);


            let lastCardST = ScrollTrigger.create({
                trigger: cards[cards.length - 1],
                start: "top top",
                markers: false
            });

            ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: "+=" + stickDistance,
                pin: section,
                pinSpacing: true,
                markers: false
            });

            cards.forEach((card, index) => {
                if (index === 0) return;
                gsap.to(card, {
                    y: () => -(card.offsetTop - cards[0].offsetTop),
                    ease: "none",
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                        markers: false
                    }
                });

            });
            tiggerList.style.height = cardHeight + "px";
            ScrollTrigger.refresh();
        }
    });

    //====== Dark Mode

    // const switchBtn = document.querySelector(".cl_switch");
    // const icon = switchBtn.querySelector("i");
    // if (localStorage.getItem("theme") === "light") {
    //     document.body.classList.add("light");
    //     icon.className = "far fa-sun";
    // }
    // switchBtn.addEventListener("click", () => {
    //     gsap.fromTo(switchBtn
    //         { scale: 1, rotate: 0 },
    //         { scale: 1, rotate: 360, duration: 0.4, ease: "power2.out" }
    //     );
    //     gsap.fromTo(icon,
    //         { opacity: 0, y: 10 },
    //         { opacity: 1, y: 0, duration: 0.3, delay: 0.15 }
    //     );
    //     document.body.classList.toggle("light");
    //     const isLight = document.body.classList.contains("light");
    //     icon.className = isLight ? "far fa-moon" : "far fa-sun";
    //     localStorage.setItem("theme", isLight ? "light" : "dark");
    // });

    //====== Aos 
    
    AOS.init({
        offset: 0
    });

})(window.jQuery);