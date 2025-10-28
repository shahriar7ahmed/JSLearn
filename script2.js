const $ = (selector, scope = document) => scope.querySelector(selector);

const refs = {
    boxContainer: $("#boxContainer"),
    createBoxBtn: $("#createBox"),
    menu: $("#menu"),
    loginBtn: $("#loginBtn"),
    loginMessage: $("#loginMessage"),
    list: $("#observeList"),
    addItemBtn: $("#addItem"),
    toggleBtn: $("#toggleTheme"),
    child: $(".child"),
};

let boxCount = 0;

if (refs.createBoxBtn && refs.boxContainer) {
    refs.createBoxBtn.addEventListener("click", () => {
        refs.boxContainer.insertAdjacentHTML(
            "beforeend",
            `<div class="box">${++boxCount}</div>`
        );
    });
}

if (refs.menu) {
    refs.menu.addEventListener("click", ({ target }) => {
        const item = target.closest("li");
        if (item) alert(`You clicked: ${item.dataset.page}`);
    });
}

if (refs.loginBtn && refs.loginMessage) {
    document.addEventListener("userLogin", ({ detail }) => {
        refs.loginMessage.textContent = `Welcome ${detail.username}! Logged in at ${detail.time}`;
    });

    refs.loginBtn.addEventListener("click", () => {
        document.dispatchEvent(
            new CustomEvent("userLogin", {
                detail: { username: "Ahmed", time: new Date().toLocaleTimeString() },
            })
        );
    });
}

const debounce = (fn, delay) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
};

const throttle = (fn, limit) => {
    let pending = false;
    return (...args) => {
        if (pending) return;
        pending = true;
        fn(...args);
        setTimeout(() => {
            pending = false;
        }, limit);
    };
};

window.addEventListener(
    "resize",
    debounce(() => {
        console.log("Debounced resize:", new Date().toLocaleTimeString());
    }, 500)
);

window.addEventListener(
    "scroll",
    throttle(() => {
        console.log("Throttled scroll:", new Date().toLocaleTimeString());
    }, 500)
);

if (refs.list) {
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) console.log("DOM Change:", mutation);
    });
    observer.observe(refs.list, { childList: true });
}

if (refs.addItemBtn && refs.list) {
    refs.addItemBtn.addEventListener("click", () => {
        refs.list.insertAdjacentHTML(
            "beforeend",
            `<li>Item ${refs.list.children.length + 1}</li>`
        );
    });
}

if (refs.toggleBtn) {
    refs.toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
}

if (refs.child) {
    console.log("Parent Node:", refs.child.parentNode);
    console.log("Previous Sibling:", refs.child.previousElementSibling);
    console.log("Next Sibling:", refs.child.nextElementSibling);
}
