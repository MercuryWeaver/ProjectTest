import React, { useState, useMemo } from "react";
import styled, { css } from "styled-components";
import TwoPeople from '../../assets/v2/2People.svg?react';
import SinglePerson from '../../assets/v2/SinglePerson.svg?react';
import StackedBooks from '../../assets/v2/StackedBooks.svg?react';
import GlassIcon from '../../assets/v2/Glass.svg?react';

const vw = (px) => `${(px / 1920) * 100}vw`;
const ProfilePicture = styled.div``;
const ParentContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    font-family: "Poppins", sans-serif;
    gap: ${vw(31)};
`;
const Title = styled.div``;
const InfoHeader = styled.div``;
const Semicolon = styled.div``;
const InfoData = styled.div``;
const InfoNumeric  = styled.div``;
const MainInfoContainer  = styled.div``;
const TeachContainer = styled.div``;
const TeachInfo = styled.div``;
const Searchbar = styled.div``;
const ListElement = styled.div``;
const StudentRowsContainer = styled.div``;

const ToprowContainer = styled.div`
    display: flex;
    gap: ${vw(38)};
`;

const StatContainer = styled.div`
    color: #FBFCFF;
    background: linear-gradient(90deg, #93c5fd 0%, #2563eb 100%);
    border-radius: ${vw(15)};
    width: ${vw(223)};
    height: ${vw(209)};
    & > ${Title} {
        font-size: calc(20 / 1920 * 100cqi);
        margin: ${vw(44)} auto ${vw(32)} ${vw(28)};
        text-align: left;
    }


    & > ${MainInfoContainer} {
        width: 100%;
        display: flex;
        justify-content: center;
        gap: ${vw(15)};
        & > svg {
            width: ${vw(60)};
            height: ${vw(60)};
        }

        & > ${InfoNumeric} {
            display: flex;
            align-self: center;
            font-size: calc(64 / 1920 * 100cqi);
            font-weight: 700
        }
    }
`;

const HomeroomInfo = styled.div`
    width: ${vw(749)};
    height: ${vw(209)};
    background: #FBFCFF;
    border-radius: ${vw(15)};
    box-sizing: border-box;
    & > ${MainInfoContainer} {
        display: flex;
        gap: ${vw(40)};
        & > ${ProfilePicture} {
            box-sizing: border-box;
            width: ${vw(122)};
            height: ${vw(160)};
            border-radius: ${vw(15)};
            background: #ff0000;
            flex-shrink: 0;
            margin-left: ${vw(38)};
            margin-top: ${vw(24)};
        }

        & > ${TeachContainer} {
            & > ${Title} {
                margin-top: ${vw(23)};
                text-align: left;
                color: #0B1220;
                font-size: calc(20 / 1920 * 100cqi);
                width: ${vw(125)};
                height: ${vw(29)};
            }

            & > ${TeachInfo} {
                margin-top: ${vw(23)};
                font-size: calc(16 / 1920 * 100cqi);
                color: #484D58;
                display: grid;
                min-width: 0;
                display: grid;
                grid-template-columns: ${vw(80)} ${vw(1)} auto;
                column-gap: ${vw(12)};
                row-gap: ${vw(10)};
                align-content: start;
                align-items: center;
                & > ${InfoHeader} {
                    text-align: left;
                }

                & > ${Semicolon} {

                }

                & > ${InfoData} {
                    text-align: left;
                }
            }
        }
    }
`;

const StudentList = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: ${vw(1533)};
    height: ${vw(563)};
    border-radius: ${vw(15)};
    background: #FBFCFF;
    padding-left: ${vw(49)};
    padding-right: ${vw(49)};
    padding-top: ${vw(38)};
    box-sizing: border-box;

    & > ${Searchbar} {
        margin-right: auto;
        box-sizing: border-box;
        font-size: calc(20 / 1920 * 100cqi);
        display: flex;
        padding: 0 ${vw(16)} 0 ${vw(16)};
        align-items: center;
        box-sizing: border-box;
        border-radius: ${vw(15)};
        width: ${vw(511)};
        height: ${vw(37)};
        font-weight: 500;
        border: ${vw(1)} solid #E4F0FE;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;

        &:focus-within {
            border-color: #2563EB;
            box-shadow: 0 0 0 ${vw(2)} rgba(37, 99, 235, 0.25);
        }

        & > svg {
            width: ${vw(22)};
            height: ${vw(22)};
        }
        
        & > input {
            width: 100%;
            color: #0B1220;
            background: transparent;
            border: none;
            outline: none;
            font: inherit;
            &:focus {
                outline: none;
            }
            &::placeholder {
                font-weight: 300;
                color: #C2C3C7;
            }
        }
    }

    & > ${ToprowContainer} {
        box-sizing: border-box;
        border-radius: ${vw(15)};
        background: linear-gradient(90deg, #2563EB 12%, #93C5FD 45%, #2563EB 82%);
        grid-template-columns: ${vw(125)} ${vw(832)} ${vw(92)} 1fr;
        width: 100%;
        height: ${vw(52)};
        margin-top: ${vw(25)};
        font-size: calc(20 / 1920 * 100cqi);
        color: #FBFCFF;
        min-width: 0;
        display: grid;
        align-items: center;

        & > ${Title} {
            text-align: left;
            margin-left: ${vw(110)};
        }
    }

    & > ${StudentRowsContainer}{
        width: 100%;
        display: flex;
        flex-direction: column;
        overflow-y: auto;
        flex: 1;
        min-height: 0;

        & > ${ListElement} {
            flex-shrink: 0;
            box-sizing: border-box;
            width: 100%;
            display: flex;
            height: ${vw(143)};
            align-items: center;

            & > ${ProfilePicture} {
                margin-left: ${vw(93)};
                box-sizing: border-box;
                background: #2563EB;
                height: ${vw(111)};
                width: ${vw(90)};
                border-radius: ${vw(15)};
            }

            & > ${Title}{
                text-align: left;
                margin-left: ${vw(93)};
                width: ${vw(820)};
            }

            & > ${InfoNumeric} {
                text-align: left;
                width: ${vw(120)};
                margin-left: ${vw(20)};
            }

            & > ${InfoData} {
                text-align: left;
                margin-left: ${vw(40)};
                text-align: left;
                min-width: 0;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
        }
    }
    

    
`;

function getAllStudentsByNameOrder(students) {
    return [...students].sort((a, b) =>
        a.nama.localeCompare(b.nama, "id", { sensitivity: "base" })
    );
}

function filterStudentsByName(students, query) {
    const sorted = getAllStudentsByNameOrder(students);
    const trimmed = query.trim().toLowerCase();
    if (trimmed === "") return sorted;
    return sorted.filter((s) => s.nama.toLowerCase().includes(trimmed));
}

function queryStudents(students, query) {
    return filterStudentsByName(students, query);
}

var AllStudents = [
    { NIS: 252525251, nama: "ASopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Laki-Laki" },
    { NIS: 252525252, nama: "BSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Perempuan" },
    { NIS: 252525253, nama: "CSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Laki-Laki" },
    { NIS: 252525254, nama: "DSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Perempuan" },
    { NIS: 252525255, nama: "ESopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Laki-Laki" },
    { NIS: 252525256, nama: "FSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Perempuan" },
    { NIS: 252525257, nama: "GSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Laki-Laki" },
    { NIS: 252525258, nama: "HSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Perempuan" },
    { NIS: 252525259, nama: "ISopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Laki-Laki" },
    { NIS: 252525250, nama: "JSopto Pramutyo Mutiara Kilimanjaro Mojokerto Karansabes Kissinger", sex: "Perempuan" },
];

const KelasMenu = () => {
    const [searchValue, setSearchValue] = useState("");

    // useMemo so the sort/filter only reruns when the search changes
    const visibleStudents = useMemo(
        () => queryStudents(AllStudents, searchValue),
        [searchValue]
    );

    return (
        <ParentContainer>
            <ToprowContainer>
                <HomeroomInfo><MainInfoContainer>
                <ProfilePicture/>
                <TeachContainer>
                    <Title>Wali Kelas</Title>
                    <TeachInfo>
                        <InfoHeader>Nama</InfoHeader><Semicolon>:</Semicolon><InfoData>Walas</InfoData>
                        <InfoHeader>NIDN</InfoHeader><Semicolon>:</Semicolon><InfoData>123123123</InfoData>
                        <InfoHeader>No. Telp</InfoHeader><Semicolon>:</Semicolon><InfoData>0881728323</InfoData>
                    </TeachInfo>
                </TeachContainer>
                </MainInfoContainer></HomeroomInfo>

                <StatContainer>
                    <Title>Kelas</Title>
                    <MainInfoContainer>
                        <TwoPeople/>
                        <InfoNumeric>XII</InfoNumeric>
                    </MainInfoContainer>
                </StatContainer>

                <StatContainer>
                    <Title>Jumlah Siswa</Title>
                    <MainInfoContainer>
                        <SinglePerson/>
                        <InfoNumeric>35</InfoNumeric>
                    </MainInfoContainer>
                </StatContainer>

                <StatContainer>
                    <Title>Jurusan</Title>
                    <MainInfoContainer>
                        <StackedBooks/>
                        <InfoNumeric>IPA</InfoNumeric>
                    </MainInfoContainer>
                </StatContainer>
            </ToprowContainer>
            <StudentList>
                <Searchbar>
                    <input
                        name="SiswaSearch"
                        placeholder="Masukan Nama Siswa"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                    <GlassIcon/>
                </Searchbar>
                <ToprowContainer>
                    <Title>Profil</Title>
                    <Title>Nama</Title>
                    <Title>NIS</Title>
                    <Title>Kelamin</Title>
                </ToprowContainer>
                <StudentRowsContainer>
                    {visibleStudents.map((student) => (
                        <ListElement key={student.NIS}>
                            <ProfilePicture />
                            <Title>{student.nama}</Title>
                            <InfoNumeric>{student.NIS}</InfoNumeric>
                            <InfoData>{student.sex}</InfoData>
                        </ListElement>
                    ))}
                </StudentRowsContainer>
            </StudentList>
        </ParentContainer>
    );
};

export default KelasMenu;