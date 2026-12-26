import { useState, useEffect } from "react";

/** 
 * 
*/

export function useScrollProgress(): number {
    const [progress, setProgress] = useState(0);

    useEffect(() =>{
        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight = window.innerHeight;
            setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
        };
    })
}