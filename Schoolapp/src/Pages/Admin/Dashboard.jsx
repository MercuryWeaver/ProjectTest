import Icon from '../../Components/icon';
import SP from '../../assets/icons/SinglePerson.svg?react';
import ThreeP from '../../assets/icons/community.svg?react';
import FieldSport from '../../assets/icons/FieldSport.svg?react';
import TeachBoard from '../../assets/icons/TeachingBoard.svg?react';
import Teachers from '../../assets/icons/Teaching.svg?react';
import RoomSqr from '../../assets/icons/Sqr_Sqr.svg?react';


import Amogus from '../../assets/icons/AmogusBanner.png';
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

            <div className='grid grid-cols-4 gap-[32.5px]'>
                <div>
                    <p></p>
                    <div>
                        <Icon icon={single}/>
                    </div>
                </div>
            </div>
        </div>
    )
}