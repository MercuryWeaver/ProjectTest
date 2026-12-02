import React, { useState } from "react";
import styled, { css } from "styled-components";
import ReportIcon from '../../assets/v2/report.svg?react'
import ClassIcon from '../../assets/v2/community.svg?react'
import HomeIcon from '../../assets/icons/figma-aset/ant-design-home-filled-7.svg?react';
import UserIcon from '../../assets/icons/figma-aset/basil-user-solid-2.svg?react';
import HatIcon from '../../assets/v2/hat.svg?react'
import DashboardIcon from '../../assets/v2/cross-sqr.svg?react'

import DashboardMenu from './Dashboard';
import BiodataMenu from '../Biodata';
import KelasMenu from './Kelas';
import NilaiMenu from './ReportView';
import SandboxMenu from './blank';


const Title = styled.div``;
const ProfilePicture = styled.div``;

const vw = (px) => `${(px / 1920) * 100}vw`;

const MenuTitle = styled.div`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    background: linear-gradient(
        90deg,
        rgba(251, 252, 255, 1) 0%,
        rgba(239, 246, 255, 1) 50%,
        rgba(251, 252, 255, 1) 100%
    );
    gap: ${vw(1145)};
    margin: ${vw(60)} auto ${vw(64)} auto;
    border-radius: ${vw(15)};
    height: ${vw(92)};
    width: ${vw(1534)};

    & > ${Title} {
        margin: auto 0 auto ${vw(46)};
        text-align: left;
        color: #5667a7;
        Font-family: "Poppins-Bold", sans-serif;
        font-size: calc(28 / 1920 * 100cqi);
        font-weight: 700;
        letter-spacing: 0;
        line-height: 25px;
        white-space: nowrap;
        width: ${vw(228)};
    }

    & > ${ProfilePicture} {
        width: ${vw(55)};
        height: ${vw(55)};
        outline: 2px solid #5670A7;
        border-radius: 50%
    }
`;

const IconBox = styled.div`
    width: ${vw(30)};
    height: ${vw(30)};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-left: ${vw(48)};
`;

const Layout = styled.div`
    display: flex;
    background: #EFF6FF;
    width: 100vw;
    height: 100vh;
`;

const LeftSidebar = styled.div`
    border-radius: ${vw(15)};
    width: ${vw(322)};
    height: 100vh;
    background: #FBFCFF;
    display: flex;
    flex-direction: column;
`;

const iconStyles = css`
    & > svg { flex-shrink: 0; box-sizing: border-box; color: inherit; }
`;

const LogoRow = styled.div`
    width: ${vw(233)};
    height: ${vw(87)};
    margin: ${vw(41)} auto ${vw(83)} auto;
    display: flex;
    align-items: flex-end;
    gap: calc(16 / 1920 * 100vw);
    color: #2563EB;
    ${iconStyles}
    & > svg {
        height: ${vw(72)};
        width: ${vw(64)};
    }

    & > ${Title} {
        background: linear-gradient(
            180deg,
            rgba(147, 197, 253, 1) 0%,
            rgba(37, 99, 235, 1) 100%
        );
        text-align: left;
        background-clip: text;
        color: transparent;
        font-family: 'Poppins', sans-serif;
        font-size: calc(32 / 1920 * 100cqi);
        font-weight: 700;
        letter-spacing: 0;
        line-height: normal;
        text-fill-color: transparent;
    }
`;

const ButtonRow = styled.div`
    display: flex;
    flex-direction: column;
    font-family: 'Poppins', sans-serif;
    align-items: center;
    gap: calc(31 / 900 * 100vh);
`;

const MenuButton = styled.div`
    display: flex;
    height: ${vw(61)};
    width: ${vw(255)};
    border-radius: ${vw(15)};
    box-sizing: border-box;
    align-items: center;
    gap: ${vw(6)};
    cursor: pointer;
    color: #0B1220;
    transition: background 0.1s ease, color 0.1s ease;

    ${iconStyles}
    & ${IconBox} svg,
    & ${IconBox} svg path {
        color: inherit;
        fill: currentColor;
        stroke: currentColor;
    }
    & > ${Title} {
        font-size: calc(16 / 1920 * 100cqi);
        font-weight: 300;
        color: inherit;
    }

    &:hover,
    &[data-active="true"] {
        background: #2563EB;
        color: #ffffff;
    }
`;

const Main = styled.div`
    flex: 1;
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #EFF6FF;
    font-family: 'Poppins', sans-serif;
`;

const MENUS = [
    { key: "Dashboard", Menu: DashboardMenu, Icon: DashboardIcon, iwidth: vw(23), iheight: vw(23) },
    { key: "Report",    Menu: NilaiMenu,     Icon: ReportIcon,    iwidth: vw(19), iheight: vw(24) },
    { key: "Kelas",     Menu: KelasMenu,    Icon: ClassIcon,     iwidth: vw(23), iheight: vw(21) },
];

const StudentHome = () => {
    const [selected, setSelected] = useState("Dashboard");
    const { Menu } = MENUS.find(m => m.key === selected);

    return (
        <Layout>
            <LeftSidebar>
                <LogoRow>
                    <HatIcon />
                    <Title>SMA 1 Konoha</Title>
                </LogoRow>
                <ButtonRow>
                    {MENUS.map(({ key, Icon, iwidth, iheight }) => (
                        <MenuButton key={key} data-active={selected === key} onClick={() => setSelected(key)}>
                            <IconBox>
                                <Icon width={iwidth} height={iheight} />
                            </IconBox>
                            <Title>{key}</Title>
                        </MenuButton>
                    ))}
                </ButtonRow>
            </LeftSidebar>
            <Main>
                <MenuTitle><Title>{selected}</Title><ProfilePicture></ProfilePicture></MenuTitle>
                <Menu />
            </Main>
        </Layout>
    );
};

export default StudentHome;