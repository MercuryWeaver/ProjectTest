import React, { useState } from "react";
import styled, { css } from "styled-components";
import GraphIcon from '../../assets/icons/figma-aset/bi-bar-chart-fill-1.svg?react';
import CalendarIcon from '../../assets/icons/figma-aset/clarity-date-solid-4.svg?react';
import SchoolIcon from '../../assets/icons/figma-aset/ic-outline-school-8.svg?react';
import HomeIcon from '../../assets/icons/figma-aset/ant-design-home-filled-7.svg?react';
import UserIcon from '../../assets/icons/figma-aset/basil-user-solid-2.svg?react';

import DashboardMenu from './Dashboard';
import BiodataMenu from './Biodata';
import JadwalMenu from './Schedule';
import NilaiMenu from './Rapport';

const Title = styled.div``;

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
`;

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