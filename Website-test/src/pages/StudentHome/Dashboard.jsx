import React, { useState } from "react";
import styled, { css } from "styled-components";
import GraphIcon from '../../assets/icons/figma-aset/bi-bar-chart-fill-1.svg?react';
import CalendarIcon from '../../assets/icons/figma-aset/clarity-date-solid-4.svg?react';
import CheckmarkIcon from '../../assets/icons/figma-aset/vector-13.svg?react';

const Title = styled.div``;
const Subtitle = styled.div``;
const Stats = styled.div``;
const StatsElem = styled.div``;

const LoadedStudent = 'john doe';

const WelcomeRow = styled.div`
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
`

    

const OverviewRow = styled.div`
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
`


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

export default DashboardMenu;