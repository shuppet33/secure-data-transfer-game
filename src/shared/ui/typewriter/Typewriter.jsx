import {useEffect, useState} from "react";
import styled from "styled-components";

const STypewriterContainer = styled.div`
    width: 100%;
    height: 100%;
`

export const Typewriter = ({children, speed}) => {
    const [displayedText, setDisplayedText] = useState('')
    const [index, setIndex] = useState(0)
    const [isPrinting] = useState(true)
    const [isCursorVisible, setIsCursorVisible] = useState(true)

    // эффект печатной машинки
    useEffect(() => {
        if (!children) return;

        let timeout = setTimeout(() => {
            if (index < children.length) {
                console.log(setDisplayedText(prev => prev + children[index]))
                setIndex(prev => prev + 1)
            }
        }, speed)
        return () => clearTimeout(timeout)
    }, [index])

    // эффект мигающего курсора
    useEffect(() => {
        const timeout = setTimeout(() => isCursorVisible ? setIsCursorVisible(false) : setIsCursorVisible(true), 400)

        return () => clearTimeout(timeout)
    },)

    const doubleClick = () => {
        setDisplayedText(children)
        setIndex(children.length)
    }

    return (
        <STypewriterContainer onDoubleClick={doubleClick}>
            {displayedText}{isPrinting && isCursorVisible ? '|' : undefined}
        </STypewriterContainer>
    )
}
