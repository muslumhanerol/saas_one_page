import { useState, useEffect, useRef, useCallback } from "react";

interface MousePosition {
    x: number;
    y: number;
}

/** Return current mouse position in both absolute and normalised (-0.5 to 0.5) forms. **/


export function useMousePosition() {
    const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });
    const [normalised, setNormalised] = useState<MousePosition>({ x: 0, y: 0});
    const refId = useRef<number | null>(null);

    const handleMouseMove = useCallback((e: MouseEvent) =>{
        if (refId.current !== null) cancelAnimationFrame(refId.current);
        refId.current = requestAnimationFrame(() => {
            
        })
    })

}