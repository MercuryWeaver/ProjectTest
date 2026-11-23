import React, { useState } from "react";
import styled, { css } from "styled-components";
import InfiniteCarousel from '../../components/InfiniteCaraousel';
import ClockIcon from '../../assets/v2/Clock.svg?react';
import StackedBook from '../../assets/v2/StackedBooks.svg?react';
import UserIcon from '../../assets/v2/SinglePerson.svg?react';
import ThreePeople from '../../assets/v2/3People.svg?react';
import AmogusBanner from '../../assets/v2/AmogusBanner.png';
import CalendarIcon from '../../assets/v2/Calendar.svg?react';

const vw = (px) => `${(px / 1920) * 100}vw`;

const ScheduleList = styled.div``;
const InfoHeader = styled.div``;
const InfoData = styled.div``;
const Semicolon = styled.div``;
const Info = styled.div``;
const ProfilePicture = styled.div``;

// Descendant selector (not child), and force every shape to inherit color.
const iconStyles = css`
    & svg {
        flex-shrink: 0;
        box-sizing: border-box;
        display: block;
        color: inherit;
        fill: currentColor;
        stroke: currentColor;
    }
    & svg path,
    & svg circle,
    & svg rect,
    & svg polygon,
    & svg line,
    & svg ellipse,
    & svg polyline {
        fill: currentColor;
        stroke: currentColor;
    }
`;

const Title = styled.div``;
const PengajarInfo = styled.div``;
const MainInfo = styled.div``;
const OverviewRow = styled.div``;
const AttendButton = styled.div``;
const ViewContainer = styled.div``;
const Subtitle = styled.div``;
const DateWelcome = styled.div``;
const JadwalPel = styled.div``;
const InfoJadwal = styled.div``;
const Pengajar = styled.div``;
const FooterInfo = styled.div``;
const ScheduleButton = styled.div``;
const TitleRow = styled.div``;
const IconContainer = styled.div``;
const InfoContainer = styled.div``;

const ScheduleCarousel = styled.div`
    display: flex;
    justify-content: center;
`;

const ParentContainer = styled.div`
    ${iconStyles}
    font-family: "Poppins-Bold", sans-serif;
    display: flex;
    flex-direction: column;
    gap: ${vw(32)};
`;

const MainContainer = styled.div`
    display: flex;
    gap: ${vw(32)};
    margin-left: ${vw(32)};
    margin-right: ${vw(32)};
`;

const WelcomeRow = styled.div`
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: normal;
    letter-spacing: 0;
    width: ${vw(1534)};
    height: ${vw(247)};
    margin-right: auto;
    margin-left: auto;
    border-radius: ${vw(15)};
    padding-left: ${vw(30)};
    box-sizing: border-box;
    gap: ${vw(15)};
    overflow: hidden;

    background:
        url(${AmogusBanner}),
        linear-gradient(90deg, #93C5FD 0%, #2563EB 100%);
    background-position: right top;
    background-repeat: no-repeat;

    & > ${Title} {
        margin-top: ${vw(60)};
        font-size: calc(48 / 1920 * 100cqi);
        font-weight: 700;
        color: #FBFCFF;
        height: ${vw(60)};
    }

    & > ${DateWelcome} {
        font-size: calc(24 / 1920 * 100cqi);
        font-weight: 200;
        color: #FBFCFF;
        height: ${vw(30)};
    }

    & > ${Subtitle} {
        font-size: calc(24 / 1920 * 100cqi);
        font-weight: 400;
        color: #FBFCFF;
        height: ${vw(30)};
    }
`;

const Container1 = styled.div`
    display: flex;
    flex-direction: column;
    font-family: "Poppins-Bold", sans-serif;
    line-height: normal;
    letter-spacing: 0;
    gap: ${vw(32)};

    & > ${OverviewRow} {
        display: flex;
        gap: ${vw(32)};

        & > ${ViewContainer} {
            background: #FBFCFF;
            box-sizing: border-box;
            border-radius: ${vw(15)};
            width: ${vw(360)};
            height: ${vw(177)};

            & > ${Title} {
                font-size: calc(20 / 1920 * 100cqi);
                margin-top: ${vw(23)};
                margin-left: ${vw(41)};
                text-align: left;
                color: #0B1220;
            }

            & > ${InfoContainer} {
                ${iconStyles}
                display: flex;
                align-items: center;
                justify-content: center;
                gap: ${vw(15)};
                margin-top: ${vw(12)};
                color: #5280E6;

                & svg {
                    width: ${vw(60)};
                    height: ${vw(60)};
                }

                & > ${MainInfo} {
                    font-size: calc(70 / 1920 * 100cqi);
                    text-align: center;
                    color: #5280E6;
                    font-weight: 800;
                }
            }

            & > ${FooterInfo} {
                font-size: calc(15 / 1920 * 100cqi);
                color: #858990;
                font-weight: 200;
                text-align: left;
                margin-left: ${vw(41)};
            }
        }
    }

    & > ${JadwalPel} {
        display: flex;
        gap: ${vw(32)};
        & > ${InfoJadwal} {
            box-sizing: border-box;
            background: #FBFCFF;
            display: flex;
            flex-direction: column;
            width: ${vw(1012)};
            height: ${vw(314)};
            border-radius: ${vw(15)};
            gap: ${vw(13)};
            overflow: hidden;

            & > ${TitleRow} {
                ${iconStyles}
                display: flex;
                gap: ${vw(13)};
                font-weight: 400;
                width: ${vw(894)};
                margin-top: ${vw(16)};
                margin-left: ${vw(58)};
                align-items: center;
                flex-shrink: 0;
                color: #2563EB;
                
                & > ${IconContainer}{
                    width: ${vw(60)};
                    height: ${vw(60)};
                }
                & svg {
                    width: ${vw(50)};
                    height: ${vw(50)};
                }

                & > ${Title} {
                    font-size: calc(20 / 1920 * 100cqi);
                    color: #0B1220;
                }
            }

            & > ${ScheduleList} {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: ${vw(10)};
                flex: 1;
                min-height: 0;
                overflow-y: auto;
                padding-bottom: ${vw(16)};

                scrollbar-width: none;
                &::-webkit-scrollbar { display: none; }

                & > ${ScheduleButton} {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: ${vw(15)};
                    background: #E4F0FE;
                    color: #000000;
                    font-size: calc(15 / 1920 * 100cqi);
                    width: ${vw(890)};
                    height: ${vw(38)};
                    flex-shrink: 0;

                    & > ${Title} {
                        text-align: left;
                        width: ${vw(104)};
                    }

                    & > ${Subtitle} {
                        text-align: right;
                        width: ${vw(254)};
                    }
                }
            }
        }

        & > ${Pengajar} {
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
            width: ${vw(490)};
            height: ${vw(317)};
            gap: ${vw(30)};
            background: #FBFCFF;
            border-radius: ${vw(15)};

            & > ${Title} {
                box-sizing: border-box;
                padding-top: ${vw(29)};
                padding-left: ${vw(40)};
                font-size: calc(20 / 1920 * 100cqi);
                text-align: left;
                width: 100%;
                height: ${vw(83)};
                color: #FFFFFF;
                border-radius: ${vw(15)} ${vw(15)} 0 0;
                background: linear-gradient(90deg, #93C5FD 0%, #2563EB 100%);
            }

            & > ${PengajarInfo} {
                display: flex;
                gap: ${vw(28)};
                margin-left: ${vw(29)};
                & > ${ProfilePicture} {
                    box-sizing: border-box;
                    width: ${vw(122)};
                    height: ${vw(160)};
                    border-radius: ${vw(15)};
                    background: #ff0000;
                    flex-shrink: 0;
                }

                & > ${Info} {
                        font-size: calc(15 / 1920 * 100cqi);
                        color: #0B1220;
                        flex: 1;
                        min-width: 0;
                        display: grid;
                        grid-template-columns: ${vw(50)} ${vw(1)} auto;
                        column-gap: ${vw(8)};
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
    }
`;

const LoadedTeacher = 'xxxxxxxxxxxxxxxxx';
var SelectedSubject = null;
var Semester = 1;
var Kelas = "XI IPA 3";
const DaysAttended = 77;
const Alldays = 100;
var AttendancePercentage = 0;

const Time_Code = [
    {key: "A", Time: "7:30-8:30"},
    {key: "B", Time: "8:30-9:30"},
    {key: "C", Time: "10:30-11:30"},
    {key: "D", Time: "11:30-12:30"},
    {key: "E", Time: "13:30-14:30"},
];

const Schedule_Days = [
    {key: "Senin", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "SubjectName", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
    {key: "Selasa", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "SubjectName", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
    {key: "Rabu", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "SubjectName", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
    {key: "Kamis", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "SubjectName", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
    {key: "Jumat", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "SubjectName", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
];

function getCurrentTimeAndDay() {
    const now = new Date();
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const day = days[now.getDay()];
    const hours   = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    return {
        day,
        time: `${hours}:${minutes}`,
        timeWithSeconds: `${hours}:${minutes}:${seconds}`,
        date: now.toLocaleDateString("id-ID", {
            day: "numeric", month: "long", year: "numeric"
        }),
        raw: now,
    };
}

const { day, time, date } = getCurrentTimeAndDay();

function selectSubjectWithinHour(subjects) {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const found = subjects.find((subject) => {
        const timeCode = Time_Code.find(t => t.key === subject.Time);
        if (!timeCode) return false;

        const [start, end] = timeCode.Time.split("-").map(s => s.trim());
        const toMinutes = (t) => {
            const [h, m] = t.split(":").map(Number);
            return h * 60 + m;
        };

        return currentMinutes >= toMinutes(start) && currentMinutes < toMinutes(end);
    }) ?? null;

    SelectedSubject = found;
    return found;
}

function getSubjectForDay() {
    const todayKey = (day === "Minggu" || day === "Sabtu") ? "Senin" : day;
    const todayEntry = Schedule_Days.find(d => d.key === todayKey);

    if (!todayEntry) {
        return { DaySchedule: [], Selected: null };
    }

    if (day === "Minggu" || day === "Sabtu") {
        return { DaySchedule: todayEntry.Subjects, Selected: null };
    }

    return {
        DaySchedule: todayEntry.Subjects,
        Selected: selectSubjectWithinHour(todayEntry.Subjects),
    };
}

const { DaySchedule, Selected } = getSubjectForDay();
console.log("=== Schedule for today ===", DaySchedule);
console.log("=== Selected subject (current hour) ===", Selected);
console.log("=== SelectedSubject variable ===", SelectedSubject);

const DayCarouselItems = Schedule_Days.map((d) => ({
    key: d.key,
    label: d.key,
}));

const defaultSelectedDay =
    (day === "Minggu" || day === "Sabtu") ? "Senin" : day;

const DashboardMenu = () => {
    const [selectedDay, setSelectedDay] = useState(defaultSelectedDay);

    const selectedDayEntry = Schedule_Days.find(d => d.key === selectedDay);
    const selectedDaySubjects = selectedDayEntry?.Subjects ?? [];

    return (
        <ParentContainer>
            <WelcomeRow>
                <>
                    <Title>Selamat datang, {LoadedTeacher}</Title>
                    <DateWelcome>{date}</DateWelcome>
                    <Subtitle>Tanpa bimbinganmu, kami hanyalah kertas kosong tanpa arah dan tujuan.</Subtitle>
                </>
                <AttendButton></AttendButton>
            </WelcomeRow>

            <MainContainer>
                <Container1>
                    <OverviewRow>
                        <ViewContainer><Title>Total Siswa</Title>
                        <InfoContainer>
                            <IconContainer><UserIcon style={{ width: vw(45), height: vw(50)}} /></IconContainer>
                            <MainInfo style={{ fontSize: vw(60) }}>55</MainInfo>
                        </InfoContainer>
                        </ViewContainer>

                        <ViewContainer><Title>Kelas</Title>
                        <InfoContainer>
                            <IconContainer><ThreePeople style={{ width: vw(67), height: vw(47)}} /></IconContainer>
                            
                            <MainInfo>{Semester}</MainInfo>
                        </InfoContainer>
                        </ViewContainer>

                        <ViewContainer>
                            <Title>Total Jam</Title>
                            <InfoContainer>
                                <IconContainer><ClockIcon style={{ width: vw(58), height: vw(58)}}/></IconContainer>
                                
                                <MainInfo>60</MainInfo>
                            </InfoContainer>
                        </ViewContainer>
                        <ViewContainer>
                            <Title>Mapel yang diajar</Title>
                            <InfoContainer>
                                <IconContainer><StackedBook style={{ width: vw(50), height: vw(50)}}/></IconContainer>
                                
                                <MainInfo>3</MainInfo>
                            </InfoContainer>
                        </ViewContainer>

                    </OverviewRow>

                    <JadwalPel>
                        <InfoJadwal>
                            <TitleRow><CalendarIcon/><Title>Jadwal Pelajaran</Title></TitleRow>
                            <ScheduleCarousel>
                                <InfiniteCarousel
                                    items={DayCarouselItems}
                                    itemWidth={170.8}
                                    itemHeight={31}
                                    gap={10}
                                    trackWidth={894}
                                    trackHeight={36}
                                    borderRadius={15}
                                    fontSize={15}
                                    selectedKey={selectedDay}
                                    onSelect={setSelectedDay}
                                />
                            </ScheduleCarousel>
                            <ScheduleList>
                                {selectedDaySubjects.map((subject, i) => (
                                    <ScheduleButton key={i}>
                                        <Title>{Time_Code.find(t => t.key === subject.Time)?.Time ?? subject.Time}</Title>
                                        <Subtitle>
                                            {subject.name}
                                        </Subtitle>
                                    </ScheduleButton>
                                ))}
                            </ScheduleList>
                        </InfoJadwal>

                        <Pengajar>
                            <Title>Pengajar</Title>
                            <PengajarInfo>
                                <Info>
                                    <InfoHeader>Mapel</InfoHeader><Semicolon>:</Semicolon><InfoData>SubjectName</InfoData>
                                    <InfoHeader>Kelas</InfoHeader><Semicolon>:</Semicolon><InfoData>Orang</InfoData>
                                    <InfoHeader>Ruangan</InfoHeader><Semicolon>:</Semicolon><InfoData>252525252</InfoData>
                                    <InfoHeader>Gedung</InfoHeader><Semicolon>:</Semicolon><InfoData>0820000000</InfoData>
                                    <InfoHeader>Waktu</InfoHeader><Semicolon>:</Semicolon><InfoData>07.30-08.40</InfoData>
                                </Info>
                            </PengajarInfo>
                        </Pengajar>

                    </JadwalPel>
                </Container1>

            </MainContainer>
        </ParentContainer>
    );
};

export default DashboardMenu;