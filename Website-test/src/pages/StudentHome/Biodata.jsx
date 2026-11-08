import React, { useState } from "react";
import styled, { css } from "styled-components";
import UserIcon from '../../assets/icons/figma-aset/basil-user-solid-2.svg?react';

const Title = styled.div``;
const Subtitle = styled.div``;
const Stats = styled.div``;
const WelcomeRow = styled.div``;
const OverviewRow = styled.div``;
const StatsElem = styled.div``;
const Profile = styled.div``;
const Biodata = styled.div``;
const ProfilePicture = styled.div``;


const SettingsButton = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: calc(15 / 1440 * 100vw);
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    width: calc(215 / 1440 * 100vw);
    height: calc(50 / 900 * 100vh);
    background: #444CD1;
    font-size: calc(20 / 1440 * 100cqi);
    color: #ffffff;
`;

const BioButton = styled.div`
    border-radius: calc(15 / 1440 * 100vw);
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    width: calc(344 / 1440 * 100vw);
    height: calc(50 / 900 * 100vh);
`;

const BioHeader = styled.div`
    display: flex;
    flex-direction: row;
    align-items: baseline;
    width: calc(1117 / 1440 * 100vw);
    font-family: 'Poppins', sans-serif;
    gap: calc(22 / 1440 * 100vw);
    margin-left: calc(20 / 1440 * 100vw);
    margin-top: calc(63 / 900 * 100vh);
    & > svg {
        width: calc(40 / 1440 * 100vw);
        height: calc(40 / 900 * 100vh);
        margin-left: calc(20 / 1440 * 100vw);
        flex-shrink: 0;
        path {
            fill: #444CD1;
        }
    }

    & > ${Title} {
        font-size: calc(48 / 1440 * 100cqi);
        font-weight: 700;
        color: #202372;
    }
`
const BioContent = styled.div`
    display: flex;
    flex-direction: row;
    width: calc(1117 / 1440 * 100vw);
    height: calc(708 / 900 * 100vh);
    font-family: 'Poppins', sans-serif;
    gap: calc(20 / 1440 * 100vw);
    margin-left: calc(20 / 1440 * 100vw);
    margin-top: calc(45 / 900 * 100vh);

    & > ${Profile} {
        align-items: center;
        gap: calc(20 / 1440 * 100vw);
        border-radius: calc(15 / 1440 * 100vw);
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        width: calc(290 / 1440 * 100vw);
        height: 100%;
        background: #ffffff;

        & > ${ProfilePicture} {
            width: calc(150 / 1440 * 100vw); 
            height: calc(200 / 1440 * 100vw);
            flex-shrink: 0; 
            background: #e5e7f5;                 /* placeholder tint until you add an <img> */ 
            background-size: cover; 
            background-position: center; 
            background-repeat: no-repeat; 
            overflow: hidden; 
            margin-top: calc(60 / 1440 * 100vw); /* optional: push it down from the card top */
            margin-bottom: calc(58 / 1440 * 100vw);
        }
    }

    & > ${Biodata} {
        border-radius: calc(15 / 1440 * 100vw);
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        width: calc(807 / 1440 * 100vw);
        height: 100%;
        background: #ffffff;
    }
`

const BiodataMenu = () => (<>
    <BioHeader>
        <UserIcon className="icon"/>
        <Title>Biodata Siswa</Title>
    </BioHeader>
    <BioContent>
        <Profile>
            <ProfilePicture></ProfilePicture>
            <SettingsButton>Edit Foto Profil</SettingsButton>
            <SettingsButton>Edit Biodata</SettingsButton>
            <SettingsButton style={{
                'background': '#ffffff',
                'color': '#444CD1',
                'border': '1px solid #444CD1',
            }}
            >Cetak Biodata</SettingsButton>
        </Profile>
        <Biodata>
            {/* <MenuButtons>
                <Button>Data Siswa</Button>
                <Button>Data Orang Tua/Wali</Button>
            </MenuButtons>
            <DataSiswa></DataSiswa>
            <DataOrtu></DataOrtu> */}
        </Biodata>
    </BioContent>
</>);

export default BiodataMenu;