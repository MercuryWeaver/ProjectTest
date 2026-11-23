import React, { useState } from "react";
import styled, { css } from "styled-components";
import Chart from '../StudentHome/chart';
import InfiniteCarousel from '../../components/InfiniteCaraousel';
import BadAttendance from '../../assets/v2/Bad.svg?react';
import GoodAttendance from '../../assets/v2/bi_emoji-smile-fill.svg?react';
import AmogusBanner from '../../assets/v2/AmogusBanner.png';
import CalendarIcon from '../../assets/v2/Calendar.svg?react';

const vw = (px) => `${(px / 1920) * 100}vw`;

const ScheduleList = styled.div``;
const InfoHeader = styled.div``;
const InfoData = styled.div``;
const Semicolon = styled.div``;
const Info = styled.div``;
const ProfilePicture = styled.div``;
const iconStyles = css`
    & > svg { flex-shrink: 0; box-sizing: border-box; color: inherit; }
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
const Graph = styled.div``;
const FooterInfo = styled.div``;
const ScheduleItem = styled.div``;
const ScheduleButton = styled.div``;
const TitleRow = styled.div``;

const InfoContainer = styled.div``;

const ScheduleCarousel = styled.div`
    display: flex;
    justify-content: center;
`;

const ReportGraph = styled.div`
    display: flex;
    flex-direction: column;
    width: ${vw(490)};
    height: ${vw(525)};
    background: #FBFCFF;

    & > ${Title} {
        box-sizing: border-box;
        padding-top: ${vw(29)};
        padding-left: ${vw(40)};
        font-size: calc(20 / 1920 * 100cqi);
        text-align: left;
        width: 100%;
        height: ${vw(78)};
        color: #FFFFFF;
        border-radius: ${vw(15)} ${vw(15)} 0 0;
        background: linear-gradient(90deg, #93C5FD 0%, #2563EB 100%);
    }

    & > ${Graph} {
        flex: 1;
        min-height: 0;
        position: relative;
        padding: ${vw(16)};
        box-sizing: border-box;
    }
`;

const ParentContainer = styled.div`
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
            width: ${vw(316)};
            height: ${vw(177)};

            & > ${Title} {
                font-size: calc(20 / 1920 * 100cqi);
                margin-top: ${vw(23)};
                margin-left: ${vw(41)};
                text-align: left;
                color: #0B1220;
            }

            & > ${InfoContainer} {
                display: flex;
                align-items: center;
                width: fit-content;
                gap: ${vw(15)};
                margin-left: auto;
                margin-right: auto;
                margin-top: ${vw(10)};

                & > svg {
                    width: ${vw(72)};
                    height: ${vw(72)};
                }

                & > ${MainInfo} {
                    font-size: calc(64 / 1920 * 100cqi);
                    text-align: center;
                    color: #5280E6;
                    font-weight: 700;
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
            width: ${vw(490)};
            height: ${vw(316)};
            border-radius: ${vw(15)};
            gap: ${vw(13)};
            overflow: hidden;

            & > ${TitleRow} {
                ${iconStyles}
                display: flex;
                gap: ${vw(13)};
                font-weight: 400;
                margin-top: ${vw(16)};
                margin-left: ${vw(44)};
                align-items: center;
                flex-shrink: 0;

                & > svg {
                    fill: #2563EB;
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
                height: ${vw(155)};
                min-height: 0;
                overflow-y: auto;
                overflow-x: hidden;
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
                    width: ${vw(398)};
                    height: ${vw(40)};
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

const LoadedStudent = 'xxxxxxxxxxxxxxxxx';
var SelectedSubject = null;
var Semester = 1;
var Kelas = "XI IPA 3";
const DaysAttended = 77;
const Alldays = 100;
var AttendancePercentage = 0;

const GradeGraphData = {
  labels: ['Smt1', 'Smt2', 'Smt3', 'Smt4', 'Smt5', 'Smt6'],
  datasets: [
    {
      label: 'Grade',
      data: [80, 95, 78, 79, 80, 82],
      borderColor: '#706EE7',
      backgroundColor: '#FFFFFF',
      tension: 0,
      fill: false,
    },
  ],
};

const GradeGraphOptions = {
    plugins: { legend: { display: false } },
    scales: {
        y: {
            min: 0,
            max: 100,
            afterFit: (scale) => { scale.width = 45; }
        }
    },
};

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

function getAttendanceIcon() {
    const percentage = Alldays > 0 ? (DaysAttended / Alldays) * 100 : 0;
    AttendancePercentage = percentage;
    if (percentage >= 75) {
        return GoodAttendance;
    }
    return BadAttendance;
}

const AttendanceIcon = getAttendanceIcon();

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
                    <Title>Selamat datang, {LoadedStudent}</Title>
                    <DateWelcome>{date}</DateWelcome>
                    <Subtitle>Satu jam belajar hari ini adalah investasi besar untuk masa depanmu</Subtitle>
                </>
                <AttendButton></AttendButton>
            </WelcomeRow>

            <MainContainer>
                <Container1>
                    <OverviewRow>
                        <ViewContainer><Title>Kelas</Title><InfoContainer><MainInfo style={{ fontSize: vw(48) }}>{Kelas}</MainInfo></InfoContainer></ViewContainer>
                        <ViewContainer><Title>Semester</Title><InfoContainer><MainInfo>{Semester}</MainInfo></InfoContainer><FooterInfo>ganti tahun ajaran</FooterInfo></ViewContainer>
                        <ViewContainer>
                            <Title>Persentase Kehadiran</Title>
                            <InfoContainer>
                                <AttendanceIcon />
                                <MainInfo>{AttendancePercentage}%</MainInfo>
                            </InfoContainer>
                        </ViewContainer>
                    </OverviewRow>

                    <JadwalPel>
                        <InfoJadwal>
                            <TitleRow><CalendarIcon/><Title>Jadwal Pelajaran</Title></TitleRow>
                            <ScheduleCarousel>
                                <InfiniteCarousel
                                    items={DayCarouselItems}
                                    itemWidth={91}
                                    itemHeight={31}
                                    gap={10}
                                    trackWidth={398}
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
                                <ProfilePicture></ProfilePicture>
                                <Info>
                                    <InfoHeader>Mapel</InfoHeader><Semicolon>:</Semicolon><InfoData>SubjectName</InfoData>
                                    <InfoHeader>Nama</InfoHeader><Semicolon>:</Semicolon><InfoData>Orang</InfoData>
                                    <InfoHeader>NIDN</InfoHeader><Semicolon>:</Semicolon><InfoData>252525252</InfoData>
                                    <InfoHeader>No. Telpon</InfoHeader><Semicolon>:</Semicolon><InfoData>0820000000</InfoData>
                                    <InfoHeader>Waktu</InfoHeader><Semicolon>:</Semicolon><InfoData>07.30-08.40</InfoData>
                                </Info>
                            </PengajarInfo>
                        </Pengajar>
                    </JadwalPel>
                </Container1>

                <ReportGraph>
                    <Title>Nilai Semester</Title>
                    <Graph><Chart type="line" data={GradeGraphData} options={GradeGraphOptions} /></Graph>
                </ReportGraph>
            </MainContainer>
        </ParentContainer>
    );
};

export default DashboardMenu;