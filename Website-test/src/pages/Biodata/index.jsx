import React, { useState } from "react";
import styled, { css } from "styled-components";
import UserIcon from '../../assets/icons/figma-aset/basil-user-solid-2.svg?react';
import EditBoard from './Edit';

const Title = styled.div``;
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
    cursor: pointer;

    &:hover {
        background: hsl(238, 95%, 66%);
    }
`;

const BioButton = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: calc(15 / 1440 * 100vw);
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    width: calc(344 / 1440 * 100vw);
    height: calc(50 / 900 * 100vh);
    background: #ffffff;
    color: #444CD1;
    border: 1px solid #444CD1;
    cursor: pointer;

    ${({ $active }) => $active && css`
        background: #444CD1;
        color: #ffffff;
        border: 1px solid #444CD1;
    `}
`;

const MenuButtons = styled.div`
    display: flex;
    gap: calc(20 / 1440 * 100vw);
    justify-content: center;
    margin-top: calc(35 / 900 * 100vh);
`;

const BioHeader = styled.div`
    display: flex;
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
        path { fill: #444CD1; }
    }
    & > ${Title} {
        font-size: calc(48 / 1440 * 100cqi);
        font-weight: 700;
        color: #202372;
    }
`;

const BioContent = styled.div`
    display: flex;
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
            background: #e5e7f5;
            background-size: cover;
            background-position: center;
            overflow: hidden;
            margin: calc(60 / 1440 * 100vw) 0 calc(58 / 1440 * 100vw);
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
`;

const Data = styled.div`
    display: grid;
    gap: calc(16 / 1440 * 100vw);
    padding: calc(50 / 1440 * 100vw);
    font-family: 'Poppins', sans-serif;
    font-size: calc(18 / 1440 * 100cqi);
    color: #202372;
    overflow-y: auto;
    justify-items: start;

    & > section {
        justify-self: stretch;
        margin-top: calc(16 / 1440 * 100vw);
        padding-bottom: calc(8 / 1440 * 100vw);
        border-bottom: 2px solid #e0e2f0;
        font-size: calc(22 / 1440 * 100cqi);
        font-weight: 700;
        color: #444CD1;
        text-align: left;

        &:first-child { margin-top: 0; }
    }

    & > row {
        display: flex;
        align-items: baseline;
        gap: calc(8 / 1440 * 100vw);
        & > header {
            flex-shrink: 0;
            min-width: calc(280 / 1440 * 100vw);
            color: #7a7d9e;
            font-size: calc(20 / 1440 * 100cqi);
            text-align: left;
        }
        & > value { font-weight: 600; }
    }
`;

const SISWA = [
    ['NISN', '1234567890'],
    ['Nama Lengkap', 'John Doe'],
    ['Kelas', 'XI IPA 1'],
    ['Tempat, Tanggal Lahir', 'Kalthulta, 1 Januari 2007'],
    ['Jenis Kelamin', 'Laki-laki'],
    ['Agama', 'Hindu'],
    ['Alamat', 'Jl. fufufafa Periode 3'],
    ['No. Telepon', '0812-3456-7890'],
];

const ORTU = [
    ['NIK', '1234567890'],
    ['', null],
    ['Ayah', null],
    ['Nama Ayah', 'John Doe Sr.'],
    ['Tempat, Tanggal Lahir', 'Gianyar, 6 Juni 2006'],
    ['Pekerjaan Ayah', 'Nyawit'],
    ['No. Telepon', '0812-3456-7890'],

    ['Ibu', null],
    ['Nama Ibu', 'Jane Doe'],
    ['Tempat, Tanggal Lahir', 'Gianyar, 6 Juni 2006'],
    ['Pekerjaan Ibu', 'Nyawit'],
    ['No. Telepon', '0812-3456-7890'],
];

const DataPanel = ({ rows }) => (
    <Data>
        {rows.map(([header, value], i) =>
            value === null
                ? header
                    ? <section key={`s-${i}-${header}`}>{header}</section>
                    : <div key={`sep-${i}`} />
                : <row key={`r-${i}-${header}`}><header>{header}</header><value>: {value}</value></row>
        )}
    </Data>
);

const TABS = [
    { key: 'siswa', label: 'Data Siswa', rows: SISWA },
    { key: 'ortu',  label: 'Data Orang Tua/Wali', rows: ORTU },
];

const  BiodataMenu  =  ( {  onEdit  } ) => {
    const [activeTab, setActiveTab] = useState('siswa');
    const { rows } = TABS.find(t => t.key === activeTab);

    return (<>
        <BioHeader>
            <UserIcon className="icon"/>
            <Title>Biodata Siswa</Title>
        </BioHeader>
        <BioContent>
            <Profile>
                <ProfilePicture></ProfilePicture>
                <SettingsButton>Edit Foto Profil</SettingsButton>
                <SettingsButton onClick={onEdit}>Edit Biodata</SettingsButton>
                <SettingsButton style={{
                    background: '#ffffff',
                    color: '#444CD1',
                    border: '1px solid #444CD1',
                }}
                >Cetak Biodata</SettingsButton>
            </Profile>
            <Biodata>
                <MenuButtons>
                    {TABS.map(({ key, label }) => (
                        <BioButton key={key} $active={activeTab === key} onClick={() => setActiveTab(key)}>
                            {label}
                        </BioButton>
                    ))}
                </MenuButtons>
                <DataPanel rows={rows} />
            </Biodata>
        </BioContent>
    </>);
};

const BiodataPage = () => {
    const [editing, setEditing] = useState(false);

    if (editing) {
        // pass a way back; EditBoard should accept onCancel/onSave
        return <EditBoard onCancel={() => setEditing(false)} />;
    }

    return <BiodataMenu onEdit={() => setEditing(true)} />;
};

export default BiodataPage;