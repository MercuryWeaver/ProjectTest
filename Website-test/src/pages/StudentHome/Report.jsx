import React, { useState } from "react";
import styled, { css } from "styled-components";
import InvertedCone from '../../assets/icons/figma-aset/basil-user-solid-2.svg?react';
import FileGraphs from '../../assets/v2/GraphFile.svg?react';
import FolderDown from '../../assets/v2/FolderDown.svg?react';

const vw = (px) => `${(px / 1920) * 100}vw`;
const IconStuff = styled.div``;
const iconStyles = css`
    & > svg { flex-shrink: 0; box-sizing: border-box; color: inherit; }
`;
const ParentContainer = styled.div`
    font-family: "Poppins-Bold", sans-serif;
    display: flex;
    flex-direction: column;
    height: ${vw(804)};
    width: ${vw(1534)};
    margin-left: ${vw(32)};
    margin-right: ${vw(32)};
`;

const Title = styled.div``;
const DropDown = styled.div`
    background: #FBFCFF;
    color: #C2C3C7;
    border-radius: ${vw(15)};
    box-sizing: border-box;
    height: ${vw(60)};
    width: ${vw(360)};
    margin-right: auto;
    text-align: left;
`;

const ReportItem = styled.div``;

const ReportList = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${vw(25)};
    margin-top: ${vw(93)};
    & > ${ReportItem} {
        display: flex;
        align-items: center;
        background: #FBFCFF;
        border-radius: ${vw(15)};
        box-sizing: border-box;
        height: ${vw(80)};
        width: ${vw(1534)};
        margin-right: auto;
        text-align: left;

        & > ${IconStuff} {
            ${iconStyles}
        }

        & > ${Title} {
            margin-left: ${vw(25)};
            font-size: calc(24 / 1920 * 100cqi);
            color: #5280E6;
            font-weight: 300;
        }
    }   
`;

const FolderButton = styled.button`
    all: unset;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-sizing: border-box;
    ${iconStyles}
`;

var ListRapot = [
    {key: 1},
    {key: 2},
    {key: 3},
    {key: 4},
    {key: 5},
    {key: 6},
]

const NilaiMenu   = () => {
    const handleFolderClick = (key) => {
        console.log('folder clicked:', key);
    };

    return (
        <ParentContainer>
            <DropDown>Tahun ajaran</DropDown>
            <ReportList>
                {ListRapot.map((item) => (
                    <ReportItem key={item.key}>
                        <IconStuff style={{ marginLeft: vw(25), marginRight: vw(25) }}><FileGraphs/></IconStuff>
                        <Title>Rapot Semester {item.key}</Title>
                        <FolderButton
                            type="button"
                            onClick={() => handleFolderClick(item.key)}
                            style={{ marginLeft: 'auto', marginRight: vw(80) }}
                        >
                            <FolderDown/>
                        </FolderButton>
                    </ReportItem>
                ))}
            </ReportList>
        </ParentContainer>
    );
};

export default NilaiMenu;