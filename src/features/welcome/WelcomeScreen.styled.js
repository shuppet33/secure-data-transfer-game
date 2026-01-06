import styled from "styled-components";

export const SBackground = styled.div`
    background: #232323;
    width: 100%;
    height: 100vh;
    overflow: hidden;

    .container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        flex-direction: column;
    }
`

export const SDialogWindow = styled.div`
    height: 379px;
    width: 587px;
    border: 5px solid #fff;

    padding: 15px;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    color: #fff;
    font-family: "Tiny5", sans-serif;
    font-size: 20px;

    .arrowContainer {
        display: flex;
        justify-content: end;
    }
`

export const SStartingButton = styled.button`
    background: #D9D9D9;
    padding: 20px 52px;
    cursor: pointer;

    margin-top: 56px;

    color: #232323;
    font-size: 24px;
    text-align: center;
    font-family: "Tiny5", sans-serif;
    transition: background .7s ease;

    &:hover {
        background: #D7FFC2;
    }

    &:active {
        background: #97EE8D;
        transform: translateY(5px);
    }
`
