import { useEffect, useRef } from "react";
import {useMousePosition} from "../../hooks/useMousePosition";

export function SpotlightCursor(){
    const {position} = useMousePosition();
    const spotRef = useRef<HTMLDivElement>(null)