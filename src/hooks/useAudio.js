import { useEffect } from "react";

let bgmInstance = null;
let sfxInstance = null;
let clearSfxInstance = null;
let sceneSfxInstance = null;
let subBgmInstance = null;

export function useAudio(settings) {
    useEffect(() => {
        if (!sfxInstance) {
            sfxInstance = new Audio("/bgm/button04a.mp3");
        }
        sfxInstance.volume = settings?.sfxVolume ?? 0.5;
    }, [settings?.sfxVolume]);

    function playBgm(filename) {
        if (!filename) {
            if (bgmInstance) bgmInstance.pause();
            return;
        }
        const src = `/bgm/${filename}.mp3`;
        if (bgmInstance && !bgmInstance.paused && bgmInstance.src.includes(filename)) {
            return;
        }
        if (bgmInstance) bgmInstance.pause();
        bgmInstance = new Audio(src);
        bgmInstance.loop = true;
        bgmInstance.volume = settings?.bgmVolume ?? 0.5;
        bgmInstance.play().catch(() => {});
    }

    function playSfx() {
        if (sfxInstance) {
            sfxInstance.currentTime = 0;
            sfxInstance.play().catch(() => {});
        }
    }

    function playEffectSfx(filename = "turning_a_lock2", ext = "mp3") {
        clearSfxInstance = new Audio(`/bgm/${filename}.${ext}`);
        clearSfxInstance.volume = settings?.sfxVolume ?? 0.5;
        clearSfxInstance.play().catch(() => {});
    }

    function playSceneSfx(filename) {
        sceneSfxInstance = new Audio(`/bgm/${filename}.mp3`);
        sceneSfxInstance.volume = settings?.sfxVolume ?? 0.5;
        sceneSfxInstance.play().catch(() => {});
    }

    function updateBgmVolume(volume) {
        if (bgmInstance) bgmInstance.volume = volume;
    }

    function updateSfxVolume(volume) {
        if (sfxInstance) sfxInstance.volume = volume;
    }

    function playSubBgm(filename) {
        if (!filename) {
            if (subBgmInstance) subBgmInstance.pause();
            return;
        }
        if (subBgmInstance) subBgmInstance.pause();
        subBgmInstance = new Audio(`/bgm/${filename}.mp3`);
        subBgmInstance.loop = true;
        subBgmInstance.volume = settings?.sfxVolume ?? 0.5; 
        subBgmInstance.play().catch(() => {});
    }

    function stopBgm() {
        if (bgmInstance) {
            bgmInstance.pause();
            bgmInstance = null;
        }
    }

    function stopSubBgm() {
        if (subBgmInstance) {
            subBgmInstance.pause();
            subBgmInstance = null;
        }
    }

    function updateSubBgmVolume(volume) {
        if (subBgmInstance) subBgmInstance.volume = volume;
    }

    return { playBgm, playSfx, updateBgmVolume, updateSfxVolume, stopBgm, playEffectSfx, playSceneSfx, playSubBgm, stopSubBgm, updateSubBgmVolume };
}