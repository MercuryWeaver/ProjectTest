import React, { useState } from "react";
import styled, { css } from "styled-components";
import GraphIcon from '../assets/icons/figma-aset/bi-bar-chart-fill-1.svg?react';
import CalendarIcon from '../assets/icons/figma-aset/clarity-date-solid-4.svg?react';
import CheckmarkIcon from '../assets/icons/figma-aset/vector-13.svg?react';
import SchoolIcon from '../assets/icons/figma-aset/ic-outline-school-8.svg?react';
import HomeIcon from '../assets/icons/figma-aset/ant-design-home-filled-7.svg?react';
import UserIcon from '../assets/icons/figma-aset/basil-user-solid-2.svg?react';

const Title = styled.div``;
const Subtitle = styled.div``;
const Stats = styled.div``;
const WelcomeRow = styled.div``;
const OverviewRow = styled.div``;
const StatsElem = styled.div``;

const LoadedStudent = 'john doe';

const Layout = styled.div`
    display: flex;
    width: 100vw;
    height: 100vh;
`;

const LeftSidebar = styled.div`
    width: calc(283 / 1440 * 100%);
    height: 100vh;
    background: #202372;
    display: flex;
    flex-direction: column;
`;

const LogoRow = styled.div`
    width: calc(225 / 1440 * 100vw);
    height: calc(85 / 900 * 100vh);
    margin: calc(35 / 900 * 100vh) auto;
    display: flex;
    flex-direction: row;
    gap: calc(10 / 1440 * 100vw);
    border-bottom: 2px solid #ffffff;

    & > svg {
        flex-shrink: 0;
        box-sizing: border-box;
        margin-left: calc(10 / 1440 * 100vw);
        height: calc(50 / 900 * 100vh);
        width: calc(50 / 1440 * 100vw);
        color: #ffffff;
    }

    & > ${Title} {
        font-size: calc(24 / 1440 * 100cqi);
        font-weight: 700;
        color: #ffffff;
    }
`;

const ButtonRow = styled.div`
    display: flex;
    flex-direction: column;
    font-family: 'Poppins', sans-serif;
    align-items: center;
    gap: calc(25 / 900 * 100vh);
`;

const MenuButton = styled.div`
    display: flex;
    flex-direction: row;
    height: calc(50 / 900 * 100vh);
    width: calc(185 / 1440 * 100vw);
    border-radius: calc(15 / 1440 * 100vw);
    box-sizing: border-box;
    align-items: center;
    gap: calc(10 / 1440 * 100vw);
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;

    & > svg {
        flex-shrink: 0;
        box-sizing: border-box;
        margin-left: calc(10 / 1440 * 100vw);
        height: calc(35 / 900 * 100vh);
        width: calc(35 / 1440 * 100vw);
        color: #ffffff;
    }

    & > ${Title} {
        font-size: calc(20 / 1440 * 100vw);
        color: #ffffff;
    }

    &:hover {
        background: rgba(255, 255, 255, 0.5);
    }

    ${({ $active }) => $active && css`
        background: rgba(255, 255, 255, 0.5);
    `}
`;

const Main = styled.div`
    flex: 1;
    height: 100vh;
    display: flex;
    background: #E6E7F7;
    flex-direction: column;
    font-family: 'Poppins', sans-serif;

    & > ${WelcomeRow} {
        display: flex;
        flex-direction: column;
        width: calc(1075 / 1440 * 100vw);
        height: calc(160 / 900 * 100%);
        box-sizing: border-box;
        flex-shrink: 0;
        background: #202372;
        border-radius: calc(15 / 1440 * 100vw);
        margin: calc(20 / 900 * 100vh) auto 0;
        padding-left: calc(35 / 1440 * 100vw);
        padding-top: calc(40 / 900 * 100vh);
        gap: calc(35 / 900 * 100vh);

        & > ${Title} {
            width: 100%;
            text-align: left;
            font-size: calc(36 / 1440 * 100cqi);
            font-weight: 700;
            color: #ffffff;
        }

        & > ${Subtitle} {
            width: 100%;
            text-align: left;
            font-size: calc(20 / 1440 * 100cqi);
            font-weight: 500;
            color: rgba(255, 255, 255, 0.45);
        }
    }

    & > ${OverviewRow} {
        width: 100%;
        height: calc(160 / 900 * 100%);
        display: flex;
        flex-direction: row;
        justify-content: center;
        gap: calc(20 / 1440 * 100vw);
        margin-top: calc(20 / 900 * 100vh);

        & > ${StatsElem} {
            display: flex;
            box-sizing: border-box;
            flex-shrink: 0;
            width: calc(345 / 1440 * 100vw);
            height: 100%;
            background: #ffffff;
            border-radius: calc(15 / 1440 * 100vw);
            flex-direction: row;
            align-items: center;

            & > svg {
                flex-shrink: 0;
                box-sizing: border-box;
                height: calc(80 / 900 * 100vh);
                width: calc(80 / 1440 * 100vw);
                border-radius: calc(15 / 1440 * 100vw);
                margin-right: calc(20 / 1440 * 100vw);
                margin-left: calc(30 / 1440 * 100vw);
                padding: calc(11.45 / 1440 * 100vw);
                color: #ffffff;
                background: rgba(68, 76, 209, 0.35);
            }

            & > ${Stats} {
                display: flex;
                gap: calc(20 / 1440 * 100vw);
                flex-direction: column;
                height: 100%;
                margin-top: calc(35 / 900 * 100vh);
                margin-bottom: auto;

                & > ${Title} {
                    width: 100%;
                    text-align: left;
                    font-size: calc(24 / 1440 * 100cqi);
                    font-weight: 500;
                    color: rgba(32, 35, 114, 0.37);
                }

                & > ${Subtitle} {
                    width: 100%;
                    text-align: left;
                    font-size: calc(48 / 1440 * 100cqi);
                    font-weight: 700;
                    color: #202372;
                }
            }
        }
    }
`;

const DashboardMenu = () => (
    <>
        <WelcomeRow>
            <Title>Selamat datang, "{LoadedStudent}"</Title>
            <Subtitle>Berikut ringkasan aktivitas akademikmu</Subtitle>
        </WelcomeRow>
        <OverviewRow>
            <StatsElem><GraphIcon className="icon" />
                <Stats>
                    <Title>Rata-Rata Nilai</Title>
                    <Subtitle>90%</Subtitle>
                </Stats>
            </StatsElem>

            <StatsElem><CalendarIcon className="icon" />
                <Stats>
                    <Title style={{ color: 'rgba(32, 35, 114, 0.37)' }}>Jadwal Hari Ini</Title>
                    <Subtitle style={{ fontSize: 'calc(32 / 1440 * 100cqi)' }}>4 Pelajaran</Subtitle>
                </Stats>
            </StatsElem>

            <StatsElem>
                <CheckmarkIcon className="icon" style={{ background: 'rgba(1, 235, 171, 0.3)' }} />
                <Stats>
                    <Title style={{ color: 'rgba(32, 35, 114, 0.37)' }}>Kehadiran</Title>
                    <Subtitle style={{ color: '#00A779' }}>80%</Subtitle>
                </Stats>
            </StatsElem>
        </OverviewRow>
    </>
);

const NilaiMenu   = () => (<>
    <WelcomeRow><Title>Nilai</Title></WelcomeRow>
</>);
const JadwalMenu  = () => (<><WelcomeRow><Title>Jadwal</Title></WelcomeRow></>);

const BiodataMenu = () => (<>
    <BioHeader>
        <Title>Biodata Siswa</Title>
    </BioHeader>
</>);

const MENUS = {
    Dashboard: DashboardMenu,
    Nilai:     NilaiMenu,
    Jadwal:    JadwalMenu,
    Biodata:   BiodataMenu,
};

const StudentHome = () => {
    const [selected, setSelected] = useState("Dashboard");
    const SelectedMenu = MENUS[selected];

    return (
        <Layout>
            <LeftSidebar>
                <LogoRow>
                    <SchoolIcon className="icon" />
                    <Title>SMA Negeri 1 Konoha</Title>
                </LogoRow>
                <ButtonRow>
                    <MenuButton $active={selected === "Dashboard"} onClick={() => setSelected("Dashboard")}>
                        <HomeIcon className="icon" />
                        <Title>Dashboard</Title>
                    </MenuButton>
                    <MenuButton $active={selected === "Nilai"} onClick={() => setSelected("Nilai")}>
                        <GraphIcon className="icon" />
                        <Title>Nilai</Title>
                    </MenuButton>
                    <MenuButton $active={selected === "Jadwal"} onClick={() => setSelected("Jadwal")}>
                        <CalendarIcon className="icon" />
                        <Title>Jadwal</Title>
                    </MenuButton>
                    <MenuButton $active={selected === "Biodata"} onClick={() => setSelected("Biodata")}>
                        <UserIcon className="icon" />
                        <Title>Biodata</Title>
                    </MenuButton>
                </ButtonRow>
            </LeftSidebar>
            <Main>
                <SelectedMenu />
            </Main>
        </Layout>
    );
};

export default StudentHome;