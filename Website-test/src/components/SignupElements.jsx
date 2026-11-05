import styled from "styled-components";
import bg from "../assets/ppdb.jpeg"

export const SignUpPage = styled.SignUpRoot`

`;

export const SignUpBackground = styled(Image).attrs((_props, ast) =>({

}))`
    width: 100%;
    height: 100%
`;

export const SignUpBox = styled.SignUpBox`
    background: #ffffff;
    height: 750px;
    width: 540px;
    z-index: 12;
`;