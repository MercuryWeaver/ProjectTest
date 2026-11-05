import React, { useState } from "react";
import styled from "styled-components";
import schoolbgdef from "../assets/ppdb.jpeg"

const Title = styled.div``;
const SubTitle = styled.div``;
const SignForm = styled.div``;
const Header = styled.div``;
const Form = styled.div``;
const LoginButton = styled.button``;
const ForgotButton = styled.button``;

const SignUpBackground = styled.div`
    width: 100vw;
    height: 100vh;
    background:
        linear-gradient(rgba(32, 35, 114, 0.5), rgba(32, 35, 114, 0.5)),
        url(${schoolbgdef}) center / cover no-repeat;
    display: flex;
`;

const BigText = styled.div`
    margin: 18vh 2vw auto auto;
    width: 65vw;
    
    & > ${Title} {
        color: #ffffff;
        text-align: left;
        font-weight: 800;
        font-size: 6cqi;
        line-height: 1.5;
        margin-right: auto;
        margin-left: 4vw;
        margin-bottom: 3vh;
    }

    & > ${SubTitle} {
        width: 30cqw;
        text-align: left;
        color: #ffffff;
        font-weight: 500;
        font-size: 32px;
        line-height: 1;
        margin-right: auto;
        margin-left: 4vw;
    }
`;

const SignUpBox = styled.div`
    background: #ffffff;
    height: 83.3vh;
    width: 37.5vw;
    border-radius: 5%;
    z-index: 12;
    font-size: 1rem;
    container-type: inline-size;
    margin: 9vh 4.5vh auto auto;

    & > ${Title} {
        color: #202372;
        font-weight: 700;
        font-size: 7cqi;
        padding-top: 12cqi;
        padding-bottom: 12cqi;
    }

    & > ${SignForm} {
        width: 80%;
        margin-left: auto;
        margin-right: auto;
        margin-bottom: 5cqi;

        & > ${Header} {
            padding: 2cqi;
            text-align: left;
            color: #202372;
            font-weight: 700;
            font-size: 4cqi;
            padding-top: 2cqi;
        }

        & > ${Form} {
            text-align: left;
            padding: 2cqi;
            border-radius: 2cqi;
            color: #2023725E;
            border: 0.5cqi solid #20237226;
            font-weight: 500;
            font-size: 2.5cqi;

            & > input {
                width: 100%;
                border: none;
                outline: none;
                background: transparent;
                font: inherit;
                color: #202372;

                &::placeholder { color: #20237280; }
            }
        }
    }

    & > ${LoginButton} {
        width: 80%;
        margin-left: auto;
        margin-right: auto;
        margin-bottom: 5cqi;
        padding: 2cqi;
        border-radius: 2cqi;
        background: #444CD1;
        color: #ffffff;
        font-weight: 700;
        font-size: 4cqi;
        cursor: pointer;

        &:hover {
            background: hsl(238, 95%, 66%);
        }
    }

    & > ${ForgotButton} {
        width: 80%;
        margin-left: auto;
        margin-right: auto;
        margin-bottom: 5cqi;
        border-radius: 2cqi;
        border: 0.1cqi solid #444CD1;
        padding: 2cqi;
        background: #ffffff;
        color: #444CD1;
        font-weight: 700;
        font-size: 4cqi;
        cursor: pointer;

        &:hover {
            color: hsl(237, 61%, 44%);
            background: hsla(238, 95%, 66%, 0.10);
        }
    }

`;



const SignUp = () => {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email, "Pass:", pass);   // ← your value
        // send to API, validate, etc.
    };

    return (
        <>  

            <SignUpBackground>
                <BigText>
                    <Title>
                        SMA NEGERI 1 KONOHA
                    </Title>
                    <SubTitle>
                        Website ini tersedia untuk membantu siswa, guru, beserta staff SMA Negeri 1 Konoha.
                    </SubTitle>
                </BigText>

                <SignUpBox>
                    <Title>
                        Login Account
                    </Title>

                    <SignForm>
                        <Header>
                            Email Address
                        </Header>
                        <Form>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter Your Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form>
                    </SignForm>

                    <SignForm>
                        <Header>
                            Password
                        </Header>
                        <Form>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter Your Password"
                                value={pass}
                                onChange={(e) => setPass(e.target.value)}
                            />
                        </Form>
                    </SignForm>
                    
                    <LoginButton type="submit" onClick={handleSubmit}>Login</LoginButton>
                    <ForgotButton type="button">Forgot password</ForgotButton>
                </SignUpBox>
            </SignUpBackground>
        </>

    );
};

export default SignUp;