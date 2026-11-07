import React, { useState } from "react";
import LockIcon from '../../assets/icons/figma-aset/mdi_lock.svg?react';
import EmailIcon from '../../assets/icons/figma-aset/dashicons_email.svg?react';
import styled from "styled-components";
import schoolbgdef from "../../assets/ppdb.jpeg"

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
        font-size: 1.5cqi;
        line-height: 1;
        margin-right: auto;
        margin-left: 4vw;
    }
`;

const SignUpBox = styled.div`
    background: #ffffff;
    height: 83.3vh;
    width: 37.5vw;
    flex-shrink: 0;
    border-radius: calc(30 / 540 * 37.5vw);
    z-index: 12;
    font-size: 1rem;
    container-type: inline-size;
    margin: 9vh 4.5vh auto auto;
    font-family: 'Poppins', sans-serif;
    & > ${Title} {
        color: #202372;
        height: calc(80 / 750 * 83.3vh);
        font-weight: 700;
        font-size: 7cqi;
        padding-top: calc(79 / 750 * 83.3vh);
        padding-bottom: calc(23 / 750 * 83.3vh);
    }

    & > ${SignForm} {
        width: calc(430 / 540 * 37.5vw);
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
            display: flex;
            align-items: center;
            height: calc(39 / 750 * 83.3vh);
            text-align: left;
            padding: calc(14 / 750 * 83.3vh);
            border-radius: 2cqi;
            border: 0.5cqi solid #20237226;
            font-size: 2.8 cqi;

            & > svg {
                flex-shrink: 0;
                font-size: 1.1em;
                margin-right: calc(8 / 540 * 37.5vw);
                color: #444CD1;
            }

            & > input {
                width: 100%;
                border: none;
                outline: none;
                background: transparent;
                font: inherit;
                color: #202372;

                &::placeholder {
                    color: rgba(32, 35, 114, 0.37); 
                    font-weight: 600;
                }
            }
        }
    }

    & > ${LoginButton} {
        box-sizing: border-box;
        align-items: center;
        display: flex;
        justify-content: center;
        height: calc(70 / 750 * 83.3vh);
        width: calc(430 / 540 * 37.5vw);
        padding: calc(14 / 750 * 83.3vh);
        margin-left: auto;
        margin-right: auto;
        margin-top: 42px;
        margin-bottom: 23px;
        border-radius: 2cqi;
        background: #444CD1;
        color: #ffffff;
        border: 0;
        font: inherit;
        font-weight: 700;
        font-size: 24px;
        cursor: pointer;

        &:hover {
            background: hsl(238, 95%, 66%);
        }
    }

    & > ${ForgotButton} {
        box-sizing: border-box;
        align-items: center;
        display: flex;
        justify-content: center;
        height: calc(70 / 750 * 83.3vh);
        width: calc(430 / 540 * 37.5vw);
        padding: calc(14 / 750 * 83.3vh);
        margin-left: auto;
        margin-right: auto;
        border-radius: 2cqi;
        border: 0.1cqi solid #444CD1;
        background: #ffffff;
        color: #444CD1;
        font: inherit;
        font-weight: 700;
        font-size: 24px;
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
                        <Header>Email Address</Header>
                        <Form>
                            <EmailIcon className="icon" />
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
                        <Header>Password</Header>
                        <Form>
                            <LockIcon className="icon" />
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