// =========================
// RAYAN UNIVERSE SCRIPT
// =========================


// =========================
// LOADING SCREEN REMOVE
// =========================

window.addEventListener("load", function () {

    const loader = document.querySelector(".loader");

    setTimeout(function () {

        if (loader) {

            loader.style.opacity = "0";

            setTimeout(function () {

                loader.style.display = "none";

            }, 1000);

        }

    }, 4000);

});


// =========================
// BUTTON CLICK EFFECT
// =========================

const buttons = document.querySelectorAll(
    ".main-button, .side-menu a"
);

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.style.transform = "scale(0.9)";

        setTimeout(function () {

            button.style.transform = "scale(1)";

        }, 150);

    });

});


// =========================
// WEBSITE READY MESSAGE
// =========================

console.log(
    "Rayan Universe Loaded Successfully 👑"
);


// =================================================
// RAYAN 3D DOLL SYSTEM
// =================================================

const doll = document.getElementById("doll-container");
const dollModel = document.querySelector(
    "#doll-container model-viewer"
);
const dollMessage = document.getElementById("doll-message");


// Make sure Doll exists
if (doll && dollModel) {


    // =============================================
    // DOLL DRAG SYSTEM
    // =============================================

    let dragging = false;

    let startX = 0;
    let startY = 0;

    let startLeft = 0;
    let startTop = 0;


    doll.style.pointerEvents = "auto";
    doll.style.touchAction = "none";
    doll.style.cursor = "grab";


    doll.addEventListener("pointerdown", function (e) {

        dragging = true;

        doll.style.cursor = "grabbing";

        const rect = doll.getBoundingClientRect();

        startX = e.clientX;
        startY = e.clientY;

        startLeft = rect.left;
        startTop = rect.top;

        doll.setPointerCapture(e.pointerId);

    });


    doll.addEventListener("pointermove", function (e) {

        if (!dragging) return;


        const moveX = e.clientX - startX;
        const moveY = e.clientY - startY;


        let newLeft = startLeft + moveX;
        let newTop = startTop + moveY;


        // Keep Doll inside screen

        const maxLeft =
            window.innerWidth - doll.offsetWidth;

        const maxTop =
            window.innerHeight - doll.offsetHeight;


        newLeft = Math.max(
            0,
            Math.min(newLeft, maxLeft)
        );

        newTop = Math.max(
            0,
            Math.min(newTop, maxTop)
        );


        doll.style.left = newLeft + "px";
        doll.style.top = newTop + "px";

        doll.style.right = "auto";
        doll.style.bottom = "auto";

    });


    doll.addEventListener("pointerup", function (e) {

        dragging = false;

        doll.style.cursor = "grab";

        try {
            doll.releasePointerCapture(e.pointerId);
        } catch (error) {}

    });


    doll.addEventListener("pointercancel", function () {

        dragging = false;

        doll.style.cursor = "grab";

    });



    // =============================================
    // HELLO MESSAGE
    // =============================================

    function showDollMessage(message) {

        if (!dollMessage) return;

        dollMessage.innerHTML = message;

        dollMessage.classList.add("show");


        setTimeout(function () {

            dollMessage.classList.remove("show");

        }, 3000);

    }



    // =============================================
    // DOLL CLICK REACTION
    // =============================================

    dollModel.addEventListener("click", function () {

        // Don't react while dragging

        if (dragging) return;


        // Zoom reaction

        dollModel.style.transform = "scale(1.05)";


        // Hello message

        showDollMessage(
            "👋 Hello!<br>Welcome to Rayan Universe!"
        );


        // Play first GLB animation if available

        try {

            if (
                dollModel.availableAnimations &&
                dollModel.availableAnimations.length > 0
            ) {

                dollModel.animationName =
                    dollModel.availableAnimations[0];

                dollModel.play();

            }

        } catch (error) {

            console.log(
                "Doll animation is not available."
            );

        }


        setTimeout(function () {

            dollModel.style.transform = "scale(1)";

        }, 300);

    });



    // =============================================
    // DOUBLE CLICK = SIT POSITION
    // =============================================

    let sitting = false;


    dollModel.addEventListener("dblclick", function () {

        sitting = !sitting;


        if (sitting) {

            const sitTop =
                window.innerHeight -
                doll.offsetHeight * 0.70;


            doll.style.top =
                Math.max(0, sitTop) + "px";


            doll.style.bottom = "auto";


            showDollMessage(
                "🪑 I'm sitting here 😎"
            );


        } else {

            // Return to bottom-right

            doll.style.left = "auto";
            doll.style.top = "auto";

            doll.style.right = "20px";
            doll.style.bottom = "0";

        }

    });



    // =============================================
    // SCROLL FOLLOW
    // =============================================

    let lastScroll = window.scrollY;


    window.addEventListener("scroll", function () {

        const currentScroll = window.scrollY;

        const difference =
            currentScroll - lastScroll;


        // Only move if Doll has been manually positioned

        if (
            doll.style.top !== "auto" &&
            doll.style.top !== ""
        ) {

            const currentTop =
                parseFloat(
                    getComputedStyle(doll).top
                );


            if (!isNaN(currentTop)) {

                let newTop =
                    currentTop +
                    difference * 0.15;


                const maxTop =
                    window.innerHeight -
                    doll.offsetHeight;


                newTop = Math.max(
                    0,
                    Math.min(newTop, maxTop)
                );


                doll.style.top =
                    newTop + "px";

            }

        }


        lastScroll = currentScroll;

    });



    // =============================================
    // RIGHT CLICK = RESET DOLL
    // =============================================

    doll.addEventListener(
        "contextmenu",
        function (e) {

            e.preventDefault();


            doll.style.left = "auto";
            doll.style.top = "auto";

            doll.style.right = "20px";
            doll.style.bottom = "0";


            sitting = false;


            if (dollMessage) {

                dollMessage.classList.remove("show");

            }

        }
    );

}