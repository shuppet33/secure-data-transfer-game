import styled from "styled-components";

const SArrow = styled.img`
    width: 35px;
    height: 25px;

    cursor: pointer;

    &:active {
        transform: translateY(5px);
    }
`

export const ArrowRight = ({onClick}) => {
    return (
        <>
            <SArrow onClick={onClick} src="./arrow-right.svg" alt="arrow-right"/>
        </>
    )
}