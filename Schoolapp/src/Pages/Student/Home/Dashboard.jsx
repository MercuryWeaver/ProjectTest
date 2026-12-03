import Icon from '../../../Components/icon';
import Chart from '../../../Components/Graph';
import BadAttendance from '../../../assets/icons/Bad.svg?react';
import GoodAttendance from '../../../assets/icons/bi_emoji-smile-fill.svg?react';
import Calendar from '../../../assets/icons/Calendar.svg?react';
import Carousel from '../../../Components/infcarousel';
import Amogus from '../../../assets/icons/AmogusBanner.png';
import { Navigate } from "react-router-dom";
import React, { useMemo, useEffect, useState } from 'react';
import placeholderimg from '../../../assets/Images/placeholder.png';

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

function buildScheduleByDay(rawSchedules) {
    const buckets = DAYS.map((day) => ({ day, Subjects: [] }));

    (rawSchedules ?? []).forEach((item) => {
        const bucket = buckets.find((d) => d.day === item.day);
        if (!bucket) return;

        bucket.Subjects.push({
            _start: item.start_time,
            Time: `${item.start_time} - ${item.end_time}`,
            subject: item.subject,
            room_name: item.room_name,
            teacher: item.teacher,
        });
    });

    buckets.forEach((d) => {
        d.Subjects = d.Subjects
            .sort((a, b) => a._start.localeCompare(b._start))
            .map(({ _start, ...rest }) => rest);
    });

    return buckets;
}

function getCurrentTimeAndDay() {
    const now = new Date();
    const jsDay = now.getDay(); // 0=Sun..6=Sat
    const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const day = dayNames[jsDay];
    const hours   = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    return {
        day,
        time: `${hours}:${minutes}`,
        date: now.toLocaleDateString("id-ID", {
            day: "numeric", month: "long", year: "numeric"
        }),
        raw: now,
    };
}

function selectSubjectWithinHour(subjects = []) {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    return subjects.find((subject) => {
        const [start, end] = subject.Time.split("-").map(s => s.trim());
        const toMinutes = (t) => {
            const [h, m] = t.split(":").map(Number);
            return h * 60 + m;
        };
        return currentMinutes >= toMinutes(start) && currentMinutes < toMinutes(end);
    }) ?? null;
}

export default function ReportMenu({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;

    const TahunAjaran = "2026/2027";

    const GradeGraphData = {
        labels: data.report_summary.map((_, index) => `Smt${index + 1}`),
        datasets: [
            {
                label: 'Grade',
                data: data["report_summary"],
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
        ticks: { stepSize: 20 },
        border: {
            dash: [4, 4],        // The key point: v4 uses border.dash to control the dashed style of grid lines
            display: true,
        },
        grid: {
            color: '#0B1220',
            drawOnChartArea: true,
        },
        afterFit: (scale) => { scale.width = 45; }
        },
        x: {
        border: {
            dash: [4, 4],
            display: true,
        },
        grid: {
            color: '#0B1220',
        },
        },
    },
    };

    const Schedule = useMemo(
        () => buildScheduleByDay(data.schdules_clasas ?? []),
        [data.schdules_clasas]
    );

    const { day, date } = getCurrentTimeAndDay();
    const [XpanDrop, setXpanDrop] = useState(false);
    const isWeekend = day === "Minggu" || day === "Sabtu";
    const defaultSelectedDay = isWeekend ? "Senin" : day;
    const defaultIdx = Math.max(0, Schedule.findIndex(d => d.day === defaultSelectedDay));
    const [cornersSquare, setCornersSquare] = useState(false);
    const [selectedDay, setSelectedDay] = useState(defaultSelectedDay);
    const [activeIndex, setActiveIndex] = useState(defaultIdx);
    const [selectedDaySubject, setSelectedDaySubject] = useState(null);
    const [hadir, setHadir] = useState(data["attendance_presentation"]);

    const selectedDayEntry = Schedule.find(d => d.day === selectedDay);
    const selectedDaySubjects = selectedDayEntry?.Subjects ?? [];

    const AttendButtons = (
        <div className="flex flex-col">
            <button
                onClick={() => {
                    handleAttendance("Hadir");
                }}
                className={`text-98-whit transition-colors duration-200 w-full h-16.5 hover:cursor-pointer bg-yes-green hover:bg-yes-green/95}`}
            >Hadir</button>
            <button
                onClick={() => {
                    handleAttendance("Sakit");
                }}
                className={`text-98-white transition-colors duration-200 w-full h-16.5 hover:cursor-pointer bg-no-red hover:bg-no-red/95`}
            >Sakit</button>
            <button
                onClick={() => {
                    handleAttendance("Izin");
                }}
                className={`text-98-white transition-colors duration-200 w-full h-16.5 hover:cursor-pointer bg-deep-purple-blue hover:bg-deep-purple-blue/95`}
            >Izin</button>
        </div>
    );
    
    const handleAttendance = async (Status) => {
        try {
            const query = {status: Status};
            const res = await api.post('/student/check-in', query);
        } catch (err) {
            console.error('Failed to Attend:', err);
        }
    };

    useEffect(() => {
        if (isWeekend && selectedDay === "Senin") {
            setSelectedDaySubject(null);
            return;
        }
        setSelectedDaySubject(selectSubjectWithinHour(selectedDaySubjects));
    }, [selectedDay, selectedDaySubjects, isWeekend]);

    useEffect(() => {
        const timer = setInterval(() => {
            setHadir(data["attendance_presentation"]);
        }, 1000);
        return () => clearInterval(timer);
    }, [data]);

    const [teacherPfp, setTeacherPfp] = useState(placeholderimg);

    useEffect(() => {
        const url = selectedDaySubject?.teacher?.photo_profile;
        if (!url) {
            setTeacherPfp(placeholderimg);
            return;
        }

        const cacheKey = `dashboard:${url}`;
        const cached = readCachedPfp(cacheKey);
        if (cached) {
            setTeacherPfp(cached);
            return;
        }

        let cancelled = false;
        setTeacherPfp(url); // show raw URL while fetching
        getCachedPfp(cacheKey, url)
            .then((dataUrl) => {
                if (!cancelled && dataUrl) setTeacherPfp(dataUrl);
            })
            .catch((e) => console.warn("pfp cache failed", e));

        return () => { cancelled = true; };
    }, [selectedDaySubject]);
    
    const isGood = hadir === 0 || hadir >= 75;

    const DayCarouselItems = Schedule.map((d, i) => {
        const isActive = i === activeIndex;
        return (
            <div
                key={d.day}
                className={
                    isActive
                        ? "transition-colors duration-500 flex items-center justify-center h-full w-full text-bluish-accent-white rounded-[15px] bg-clip-padding bg-linear-to-b from-light-blue to-deep-blue border border-transparent"
                        : "hover:cursor-pointer transition-colors duration-100 flex items-center justify-center h-full w-full text-deep-blue rounded-[15px] bg-transparent border border-light-blue"
                }
            >
                {d.day}
            </div>
        );
    });

    return (
        <div className="w-383.5 h-full flex flex-col gap-8">
            <div
                className='h-61.75 w-full text-98-white gap-3.75 flex rounded-[15px] pl-7.5 pt-15'
                style={{backgroundImage: `url(${Amogus}), linear-gradient(to right, var(--color-light-blue), var(--color-deep-blue))`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0, 0 0'}}
            >
                <div className='flex flex-col gap-3.75'>
                    <p className=' font-bold text-5xl'>Selamat Datang, {data["student"]["name"]}</p>
                    <p className=' font-extralight text-2xl'>{date}</p>
                    <p className='font-normal text-2xl'>Satu jam belajar hari ini adalah investasi besar untuk masa depanmu</p>
                </div>
                    
                <div className="relative ml-auto mr-17 mt-auto mb-8.5 w-52.5">
                    <button
                        onClick={() => day !== "Sabtu" && day !== "Minggu" ? setXpanDrop(v => !v) : console.log("Tidak Perlu Absen")}
                        className={`w-52.5 h-16.5 bg-ash-grey text-98-white font-bold text-[36px]
                        ${day !== "Sabtu" && day !== "Minggu" ? 'hover:cursor-pointer' : 'hover:cursor-not-allowed'}
                        hover:cursor-pointer relative z-50
                        transition-[border-radius] duration-150 ease-out
                        ${XpanDrop
                            ? 'rounded-t-[15px] rounded-b-none'          // square bottom while open
                            : 'rounded-[15px]'}
                        `}
                        style={{
                        transitionDelay: XpanDrop ? '0ms' : '400ms',
                        }}
                    >
                        None
                    </button>

                    <div
                        className={`absolute left-0 top-full w-52.5 z-40 grid
                        transition-[grid-template-rows] duration-450 ease-out
                        ${XpanDrop ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                    >
                        <div className="overflow-hidden rounded-b-[15px] bg-ash-grey shadow-lg">
                        {AttendButtons}
                        </div>
                    </div>
                </div>
            </div>

            <div className='flex flex-row gap-8'>
                <div>
                    <div className='flex flex-row gap-8'>
                        <div className='w-79 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.75 ml-10.5'>Kelas</p>
                            <p className='text-lesser-blue font-bold text-5xl w-full text-center mt-7.5 h-14.5'>{data["class_name"]}</p>
                        </div>
                        <div className='w-79 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-4.75'>Semester</p>
                            <p className='text-lesser-blue font-bold text-[64px] w-full text-center mt-4.75 h-15 leading-none'>{data["class_name"]}</p>
                            <p className='text-[15px] font-extralight text-ash-grey h-7.5 ml-4.75 mb-1.5 mt-auto'>Tahun Ajaran {TahunAjaran}</p>
                        </div>
                        <div className='w-79 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-6.5'>Persentase Kehadiran</p>
                            <div className='flex flex-row w-full mt-4.25'>
                                <Icon
                                    icon={isGood ? GoodAttendance : BadAttendance}
                                    boxClassName="ml-9.25 size-18"
                                    iconClassName="size-18"
                                />
                                <p className='text-lesser-blue font-bold text-[64px] w-50 h-15 ml-auto mt-1.25 mr-4.5 text-center leading-none '>{hadir === 0 ? 100 : hadir}%</p>
                            </div>
                        </div>
                    </div>
                    <div className='mt-8 flex-row flex gap-8'>
                        <div className='w-122.5 h-79 bg-98-white rounded-[15px] pl-11.5 pr-11.5'>
                            <div className='mt-4 flex'>
                                <Icon icon={Calendar} boxClassName='ml-1 h-12.5 w-12.5' iconClassName='w-12.5'/>
                                <p className='text-[20px] text-coal-black font-normal ml-3.25 self-center'>Jadwal Pelajaran</p>
                            </div>

                            <Carousel
                                slides={DayCarouselItems}
                                SlideType={'Student'}
                                CaroType={'Student'}
                                initialIndex={defaultIdx}
                                onChange={(i) => {
                                    setActiveIndex(i);
                                    setSelectedDay(Schedule[i].day);
                                }}
                            />

                            <div className='flex flex-col h-41.5 gap-2.5 mt-2.75 overflow-scroll'>
                                {selectedDaySubjects.map((subject, i) => (
                                    <button
                                        key={i}
                                        data-active={selectedDaySubject === subject}
                                        className='flex items-center shrink-0 h-9 rounded-[15px] text-coal-black bg-pale-blue data-[active=true]:bg-linear-to-b data-[active=true]:text-98-white data-[active=true]:from-light-blue data-[active=true]:to-deep-blue'
                                        onClick={() => setSelectedDaySubject(subject)}
                                    >
                                        <p className='ml-3.25 text-[14px] font-light'>{subject.Time}</p>
                                        <p className='w-58 text-[14px] font-light text-right mr-3.75 ml-auto'>
                                            {subject.subject}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className='w-122.5 h-79.25 bg-98-white rounded-[15px]'>
                            <div className='flex bg-linear-to-r from-light-blue to-deep-blue rounded-t-[15px] w-full h-20.75'>
                                <p className='text-white font-bold text-[20px] w-31.25 ml-10 mt-5.75 h-7.5'>Pengajar</p>
                            </div>
                            <div className='flex w-full mt-7.5 text-coal-black text-[15px] font-light'>
                                <img src={teacherPfp} className='w-30.5 h-40 rounded-[15px] bg-red-800 ml-5' alt="" />
                                <div className='ml-4 w-85 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                                    <p>Mapel</p><p>:</p><p>{selectedDaySubject?.subject ?? 'none'}</p>
                                    <p>Nama</p><p>:</p><p>{selectedDaySubject?.teacher?.name ?? 'none'}</p>
                                    <p>NIP</p><p>:</p><p>{selectedDaySubject?.teacher?.nip ?? 'none'}</p>
                                    <p>No. Telp</p><p>:</p><p>{selectedDaySubject?.teacher?.phone_number ?? 'none'}</p>
                                    <p>Waktu</p><p>:</p><p>{selectedDaySubject?.Time ?? 'none'}</p>
                                    <p>Ruangan</p><p>:</p><p>{selectedDaySubject?.room_name ?? 'none'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-122.5 h-131.25 bg-white rounded-[15px]'>
                    <div className='h-19.5 w-full rounded-t-[15px] flex bg-linear-to-r from-light-blue to-deep-blue'>
                        <p className='text-white font-bold text-[20px] w-39.5 ml-7.25 mt-5.25 h-7.5'>Nilai Semester</p>
                    </div>

                    <div className='w-115 h-111.75 mt-5 mr-5 ml-auto'><Chart type="line" data={GradeGraphData} options={GradeGraphOptions} /></div>
                </div>
            </div>
        </div>
    )
}