import Icon from '../../../Components/icon';
import Chart from '../../../Components/Graph';
import BadAttendance from '../../../assets/icons/Bad.svg?react';
import GoodAttendance from '../../../assets/icons/bi_emoji-smile-fill.svg?react';
import Calendar from '../../../assets/icons/Calendar.svg?react';
import Carousel from '../../../Components/infcarousel';
import Amogus from '../../../assets/icons/AmogusBanner.png';
import React, { useEffectEvent, useEffect, useState } from 'react';

export default function ReportMenu() {
    useEffect(() => {
        fetch("http://100.127.170.35:8000")
            .then((res) => res.json())
            .then((json) => {
                setItems(json);
                setDataIsLoaded(true);
            });
    }, []);
    var CurrentUser = "Paramartha";
    var CurrentKelas = 'XI IPA3';
    var KehadiranTotal = 100;
    var KehadiranHadir = 80;
    var CurrentSemester = "1";
    var TahunAjaran = "2026/2027";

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
        {key: "Senin", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "RR", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
        {key: "Selasa", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "TT", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
        {key: "Rabu", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "ZZ", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
        {key: "Kamis", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "BB", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
        {key: "Jumat", Subjects: [{Time: "A", name: "SubjectName", teacher: "TeacherName"}, {Time: "B", name: "GG", teacher: "TeacherName"}, {Time: "C", name: "SubjectName", teacher: "TeacherName"}, {Time: "D", name: "SubjectName", teacher: "TeacherName"}, {Time: "E", name: "SubjectName", teacher: "TeacherName"}]},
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

    function selectSubjectWithinHour(subjects = []) {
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
            console.log(currentMinutes +" "+ toMinutes(start) +" "+ toMinutes(end));

            return currentMinutes >= toMinutes(start) && currentMinutes < toMinutes(end);
        }) ?? null;

        return found;
    }

    function getSubjectForDay() {
        const todayKey = (day === "Minggu" || day === "Sabtu") ? "Senin" : day;
        const todayEntry = Schedule_Days.find(d => d.key === todayKey);

        if (!todayEntry) {
            return { DaySchedule: [], Selected: null };
        }
        
        if (day === "Minggu" || day === "Sabtu") {
            console.log("hi");
            return { DaySchedule: todayEntry.Subjects, Selected: null };
        }

        return {
            DaySchedule: todayEntry.Subjects,
            Selected: selectSubjectWithinHour(todayEntry.Subjects),
        };
    }

    const defaultSelectedDay = (day === "Minggu" || day === "Sabtu") ? "Senin" : day;
    const defaultIdx = Math.max(0, Schedule_Days.findIndex(d => d.key === defaultSelectedDay));

    const [selectedDay, setSelectedDay] = useState(defaultSelectedDay);
    const [activeIndex, setActiveIndex] = useState(defaultIdx);

    const selectedDayEntry = Schedule_Days.find(d => d.key === selectedDay);
    const selectedDaySubjects = selectedDayEntry?.Subjects ?? [];

    const [SelectedDaySchedule, setSelectedDaySchedule] = useState(getSubjectForDay().Selected);
    console.log(getSubjectForDay())
    const [hadir, setHadir] = useState(KehadiranHadir);
    const [total, setTotal] = useState(KehadiranTotal);

    const DayCarouselItems = Schedule_Days.map((d, i) => {
        const isActive = i === activeIndex;
        return (
            <div
                key={d.key}
                className={
                    isActive
                        ? "transition-colors duration-500 flex items-center justify-center h-full w-full text-bluish-accent-white rounded-[15px] bg-clip-padding bg-linear-to-b from-light-blue to-deep-blue border border-transparent"
                        : "hover:cursor-pointer transition-colors duration-100 flex items-center justify-center h-full w-full text-deep-blue rounded-[15px] bg-transparent border border-light-blue"
                }
            >
                {d.key}
            </div>
        );
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setHadir(KehadiranHadir);   // read the module vars fresh each tick
            setTotal(KehadiranTotal);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const isGood = total > 0 && hadir / total > 0.75;
    const percent = total > 0 ? (hadir / total * 100).toFixed(0) : 0;

    console.log(Time_Code.find(t => t.key === selectedDaySubjects.Time)?.Time);
    console.log(Time_Code.find(t => t.key === selectedDaySubjects.Time)?.Time);

    return (
        <div className="w-383.5 h-full flex flex-col gap-8">
            <div className='flex flex-row'>
                <div 
                    className='h-61.75 w-full text-98-white flex-col gap-3.75 flex rounded-[15px] pl-7.5 pt-15'
                    style={{backgroundImage: `url(${Amogus}), linear-gradient(to right, var(--color-light-blue), var(--color-deep-blue))`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0, 0 0'}}
                >
                    <p className=' font-bold text-5xl'>Selamat Datang, {CurrentUser}</p>
                    <p className=' font-extralight text-2xl'>{date}</p>
                    <p className='font-normal text-2xl'>Satu jam belajar hari ini adalah investasi besar untuk masa depanmu</p>
                </div>
                <button></button>
            </div>

            <div className='flex flex-row gap-8'>
                <div>
                    <div className='flex flex-row gap-8'>
                        <div className='w-79 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.75 ml-10.5'>Kelas</p>
                            <p className='text-lesser-blue font-bold text-5xl w-full text-center mt-7.5 h-14.5'>{CurrentKelas}</p>
                        </div>
                        <div className='w-79 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-4.75'>Semester</p>
                            <p className='text-lesser-blue font-bold text-[64px] w-full text-center mt-4.75 h-15 leading-none'>{CurrentSemester}</p>
                            <p className='text-[15px] font-extralight text-ash-grey h-7.5 ml-4.75 mb-1.5 mt-auto'>Tahun Ajaran {TahunAjaran}</p>
                        </div>
                        <div className='w-79 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-6.5'>Persentase Kehadiran</p>
                            <div className='flex flex-row w-full mt-4.25'>
                                <Icon
                                    icon={isGood ? GoodAttendance : BadAttendance}
                                    boxClassName="ml-9.25 size-[72px]"
                                    iconClassName="size-[72px]"
                                />
                                <p className='text-lesser-blue font-bold text-[64px] w-50 h-15 ml-auto mt-1.25 mr-4.5 text-center leading-none '>{percent}%</p>
                            </div>
                        </div>
                    </div>
                    <div className='mt-8 flex-row flex gap-8'>
                        <div className='w-122.5 h-79 bg-98-white rounded-[15px] pl-11.5 pr-11.5'>
                            <div className='mt-4 flex'>
                                <Icon icon={Calendar} boxClassName='ml-1 h-12.5 w-12.5' iconClassName='w-12.5 w-12.5'/>
                                <p className='text-[20px] text-coal-black font-normal ml-3.25 self-center'>Jadwal Pelajaran</p>
                            </div>
                            
                            <Carousel
                                slides={DayCarouselItems}
                                SlideType={'Student'}
                                CaroType={'Student'}
                                initialIndex={defaultIdx}
                                onChange={(i) => {
                                    setActiveIndex(i);
                                    setSelectedDay(Schedule_Days[i].key);
                                }}
                            />
                            
                            <div className='flex flex-col h-41.5 gap-2.5 mt-2.75 overflow-scroll'>
                                {selectedDaySubjects.map((subject, i) => (
                                    <button
                                    key={i}
                                    data-active={SelectedDaySchedule === subject}
                                    className='flex items-center shrink-0 h-9 rounded-[15px] text-coal-black bg-pale-blue data-[active=true]:bg-linear-to-b data-[active=true]:text-98-white data-[active=true]:from-light-blue data-[active=true]:to-deep-blue'
                                    onClick={() => setSelectedDaySchedule(subject)}
                                    >
                                        <p className='ml-5.25'>{Time_Code.find(t => t.key === subject.Time)?.Time ?? subject.Time}</p>
                                        <p className='w-63.5 text-right mr-4.75 ml-auto'>
                                            {subject.name}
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
                                <img className='w-30.5 h-40 rounded-[15px] bg-red-800 ml-5'/>
                                <div className='ml-4 w-85 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                                    <p>Mapel</p><p>:</p><p>{SelectedDaySchedule?.name ?? 'none'}</p>
                                    <p>Nama</p><p>:</p><p>{SelectedDaySchedule?.teacher ?? 'none'}</p>
                                    <p>NIP</p><p>:</p><p></p>
                                    <p>No. Telp</p><p>:</p><p></p>
                                    <p>Waktu</p><p>:</p><p>{Time_Code.find(t => t.key === SelectedDaySchedule?.Time)?.Time ?? 'none'}</p>
                                    <p>Ruangan</p><p>:</p><p></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-122.5 h-131.25 bg-white rounded-[15px]'>
                    <div className='h-19.5 w-full rounded-t-[15px] flex bg-linear-to-r from-light-blue to-deep-blue'>
                        <p className='text-white font-bold text-[20px] w-39.5 ml-7.25 mt-5.25 h-7.5'>Nilai Semester</p>
                    </div>
                    
                    <div><Chart type="line" data={GradeGraphData} options={GradeGraphOptions} /></div>
                </div>
            </div>
        </div>
    )
}