/**
 * useTypewriter.js - Custom Hook
 * Cycles through an array of strings with a typewriter effect.
 * @param {string[]} words - Array of strings to cycle through
 * @param {number} typeSpeed - MS per character typed (default 90)
 * @param {number} deleteSpeed - MS per character deleted (default 50)
 * @param {number} pauseDuration - MS to pause before deleting (default 1800)
 */
import { useState, useEffect } from 'react';

const useTypewriter = (words, typeSpeed = 90, deleteSpeed = 50, pauseDuration = 1800) => {
    const [displayText, setDisplayText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                // Still typing
                if (displayText.length < currentWord.length) {
                    setDisplayText(currentWord.slice(0, displayText.length + 1));
                } else {
                    // Word complete — pause then start deleting
                    setTimeout(() => setIsDeleting(true), pauseDuration);
                }
            } else {
                // Deleting
                if (displayText.length > 0) {
                    setDisplayText(currentWord.slice(0, displayText.length - 1));
                } else {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % words.length);
                }
            }
        }, isDeleting ? deleteSpeed : typeSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseDuration]);

    return displayText;
};

export default useTypewriter;
