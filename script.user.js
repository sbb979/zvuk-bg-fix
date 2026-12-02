// ==UserScript==
// @name         Background Fix
// @namespace    http://tampermonkey.net/
// @version      2026-12-02
// @description  Фикс работы музыку в фоне
// @author       You
// @match        https://zvuk.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=zvuk.com
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    const originalVisibilityState = Object.getOwnPropertyDescriptor(
        Document.prototype,
        'visibilityState'
    );

    Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        get() {
            return 'visible';
        },
    });

    const og = window.addEventListener;
    window.addEventListener = (a1, a2) => {
        if (a1 === 'blur' || a1 === 'focus' || a1 === 'visibilitychange') {
            return;
        }

        return og(a1, a2);
    };
})();
