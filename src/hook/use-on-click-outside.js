import { useEffect } from "react"

export const useOnClickOutside = (ref, handler) => {

    useEffect (() => {
        const listener = (event) => {
            const el = ref?.current
            if(!el || el.contains(event?.target) || null)
                return
            handler(event)
        }
        document.addEventListener('mousedown', listener);
        document.addEventListener('touchstrat', listener);

        return () => {
            document.removeEventListener('mousedown', listener);
            document.removeEventListener('touchstrat', listener);
        }
    } , [ref, handler])
}