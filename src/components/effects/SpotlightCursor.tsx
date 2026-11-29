import { useEffect, useRef } from "react";
import {useMousePosition} from "../../hooks/useMousePosition";

export function SpotlightCursor(){
    const {position} = useMousePosition();
    const spotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = spotRef.current;
        if (!el) return;

        el.style.transform = 'translate(${position.x - 300}px, ${position.y - 300}px)';
    }, [position]);

}    