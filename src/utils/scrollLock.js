let lockCount = 0;
let saved = { overflow: "", paddingRight: "" };

/*  
 * DOCU: Stops the page from scrolling and keeps the layout from shifting when the scrollbar disappears.  
 * Calls stack, so scrolling returns only after every lock is released.  
 *  
 */
function lockScroll() {
    if (lockCount === 0) {
        const { body, documentElement } = document;
        const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

        saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
        body.style.overflow = "hidden";

        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }
    }

    lockCount += 1;
}

/*  
 * DOCU: Releases one scroll lock and restores page scrolling when none remain.  
 *  
 */
function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);

    if (lockCount === 0) {
        document.body.style.overflow = saved.overflow;
        document.body.style.paddingRight = saved.paddingRight;
    }
}

export { lockScroll, unlockScroll };