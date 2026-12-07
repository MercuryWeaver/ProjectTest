import Icon from '../../../Components/icon';
import Community from '../../../assets/icons/3People.svg?react';
import StackedBook from '../../../assets/icons/StackedBooks.svg?react';
import Clock from '../../../assets/icons/Clock.svg?react';
import User from '../../../assets/icons/SinglePerson.svg?react';
import Calendar from '../../../assets/icons/Calendar.svg?react';
import Carousel from '../../../Components/infcarousel';
import Amogus from '../../../assets/icons/AmogusBanner.png';
import React, { useMemo, useEffect, useState, useCallback } from 'react';
import { Navigate } from 'react-router-dom';
import { downloadAllPfps } from '../../../utils/pfpCache';

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

function getCurrentTimeAndDay() {
    const now = new Date();
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const day = days[now.getDay()];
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

// Parse "HH:MM" or "HH:MM:SS" into minutes-since-midnight. Returns null on bad input.
function timeToMinutes(t) {
    if (typeof t !== 'string') return null;
    const parts = t.trim().split(":");
    if (parts.length < 2) return null;
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
    return h * 60 + m;
}

function parseTimeRange(range) {
    if (typeof range !== 'string') return null;
    const [start, end] = range.split("-").map(s => s.trim());
    const s = timeToMinutes(start);
    const e = timeToMinutes(end);
    if (s === null || e === null) return null;
    return { start: s, end: e };
}

function buildScheduleByDay(rawSchedules) {
    const buckets = DAYS.map((day) => ({ day, Subjects: [] }));

    (rawSchedules ?? []).forEach((item) => {
        const bucket = buckets.find((d) => d.day === item.day);
        if (!bucket) return;

        bucket.Subjects.push({
            _start: item.start_time ?? '',
            Time: `${item.start_time ?? ''} - ${item.end_time ?? ''}`,
            subject: item.subject ?? '',
            room_name: item.room_name ?? '',
            gedung: item.class_info?.building ?? '',
            kelas: item.class_info?.name ?? '',
        });
    });

    buckets.forEach((d) => {
        d.Subjects = d.Subjects
            .sort((a, b) => String(a._start).localeCompare(String(b._start)))
            .map(({ _start, ...rest }) => rest);
    });

    return buckets;
}

function selectSubjectWithinHour(subjects = []) {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    return subjects.find((subject) => {
        const range = parseTimeRange(subject.Time);
        if (!range) return false;
        return currentMinutes >= range.start && currentMinutes < range.end;
    }) ?? null;
}

export default function TeacherDashboard({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    return <DashboardContent data={data} />;
}

function DashboardContent({ data }) {
    const scheduleSource = data.schedule ?? [];

    const Schedule = useMemo(
        () => buildScheduleByDay(scheduleSource),
        // depend on the array reference; callers should pass a stable one
        [scheduleSource]
    );

    const CurrentUser = data.teacher?.name ?? data.name ?? '';
    const { day, date } = getCurrentTimeAndDay();
    const isWeekend = day === "Minggu" || day === "Sabtu";
    const defaultSelectedDay = isWeekend ? "Senin" : day;

    // index of the day we want to show by default (0 if not found)
    const computedDefaultIdx = useMemo(() => {
        const idx = Schedule.findIndex(d => d.day === defaultSelectedDay);
        return idx >= 0 ? idx : 0;
    }, [Schedule, defaultSelectedDay]);

    const [activeIndex, setActiveIndex] = useState(computedDefaultIdx);
    const [selectedDaySubject, setSelectedDaySubject] = useState(null);

    // Keep activeIndex in range when Schedule changes (e.g. data refresh).
    useEffect(() => {
        if (activeIndex >= Schedule.length) {
            setActiveIndex(computedDefaultIdx);
        }
    }, [Schedule, activeIndex, computedDefaultIdx]);

    const selectedDaySubjects = useMemo(
        () => Schedule[activeIndex]?.Subjects ?? [],
        [Schedule, activeIndex]
    );

    // Auto-select "subject within current hour" whenever the day changes.
    // Note: selectedDaySubjects is derived from Schedule[activeIndex], which
    // itself only changes when activeIndex or Schedule changes — so this is
    // effectively an [activeIndex, Schedule] dependency, no stale closure.
    useEffect(() => {
        if (isWeekend && Schedule[activeIndex]?.day === DAYS[0]) {
            setSelectedDaySubject(null);
            return;
        }
        setSelectedDaySubject(selectSubjectWithinHour(selectedDaySubjects));
    }, [activeIndex, Schedule, isWeekend, selectedDaySubjects]);

    // Download profile pictures once per schedule identity.
    useEffect(() => {
        const urls = scheduleSource
            .map(s => s?.teacher?.photo_profile)
            .filter(Boolean);
        if (urls.length) downloadAllPfps(urls);
    }, [scheduleSource]);

    const handleDayChange = useCallback((i) => {
        setActiveIndex(i);
    }, []);

    const DayCarouselItems = DAYS.map((d, i) => {
        const isActive = i === activeIndex;
        return (
            <div
                key={d}
                className={
                    isActive
                        ? "transition-colors duration-500 flex items-center justify-center h-full w-full text-bluish-accent-white rounded-[15px] bg-clip-padding bg-linear-to-b from-light-blue to-deep-blue border border-transparent"
                        : "hover:cursor-pointer transition-colors duration-100 flex items-center justify-center h-full w-full text-deep-blue rounded-[15px] bg-transparent border border-light-blue"
                }
            >
                {d}
            </div>
        );
    });

    const subjectKey = (s) => s ? `${s.Time}|${s.subject}` : null;
    const selectedKey = subjectKey(selectedDaySubject);

    return (
        <div className="w-383.5 min-h-full flex flex-col gap-8">
            <div className='flex flex-row'>
                <div
                    className='h-61.75 w-full text-98-white flex-col gap-3.75 flex rounded-[15px] pl-7.5 pt-15'
                    style={{backgroundImage: `url(${Amogus}), linear-gradient(to right, var(--color-light-blue), var(--color-deep-blue))`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0, 0 0'}}
                >
                    <p className=' font-bold text-5xl'>Selamat Datang, {CurrentUser}</p>
                    <p className=' font-extralight text-2xl'>{date}</p>
                    <p className='font-normal text-2xl'>Tanpa bimbinganmu, kami hanyalah kertas kosong tanpa arah dan tujuan.</p>
                </div>
            </div>

            <div className='flex flex-row gap-8'>
                <div>
                    <div className='flex flex-row gap-8'>
                        <div className='w-90 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.75 ml-10.5'>Total Siswa</p>
                            <div className='flex ml-auto mr-auto mt-5.25'>
                                <Icon
                                    icon={User}
                                    boxClassName="size-[60px]"
                                    iconClassName="h-12.5 w-11.25 [&_path]:fill-lesser-blue"
                                />
                                <p className='text-lesser-blue font-bold text-[70px] h-15 leading-none'>{data.total_student ?? 0}</p>
                            </div>
                        </div>
                        <div className='w-90 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-4.75'>Kelas</p>
                            <div className='flex mr-auto ml-auto mt-4.75'>
                                <Icon
                                    icon={Community}
                                    boxClassName="size-[80px]"
                                    iconClassName="[&_path]:h-16.75 [&_path]:w-11.75 [&_path]:fill-lesser-blue"
                                />
                                <p className='text-lesser-blue font-bold text-[70px] h-15 leading-none mt-auto mb-4'>{data.total_class ?? 0}</p>
                            </div>
                        </div>
                        <div className='w-90 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-6.5'>Total Jam</p>
                            <div className='flex flex-row mt-4.25 ml-25 mr-auto'>
                                <Icon
                                    icon={Clock}
                                    boxClassName="size-[70px]"
                                    iconClassName="size-[58px]"
                                />
                                <p className='text-lesser-blue font-bold text-[70px] h-15 mt-1.25 text-left leading-none'>{data.total_hours ?? 0}</p>
                            </div>
                        </div>
                        <div className='w-90 h-44.25 bg-98-white rounded-[15px] flex flex-col'>
                            <p className='text-coal-black font-normal text-[20px] mt-5.25 ml-4.75'>Mapel</p>
                            <div className='flex mr-auto ml-auto mt-6'>
                                <Icon
                                    icon={StackedBook}
                                    boxClassName="size-[60px]"
                                    iconClassName="[&_path]:fill-lesser-blue"
                                />
                                <p className='text-lesser-blue font-bold text-[70px] ml-1.5 h-15 leading-none'>{data.total_specialization ?? 0}</p>
                            </div>
                        </div>
                    </div>
                    <div className='mt-8 flex-row flex gap-8'>
                        <div className='w-253 h-79 bg-98-white rounded-[15px] pl-12.5 pr-12.5'>
                            <div className='mt-4 flex'>
                                <Icon icon={Calendar} boxClassName='ml-1 h-12.5 w-12.5' iconClassName='w-12.5 w-12.5'/>
                                <p className='text-[20px] text-coal-black font-normal ml-3.25 self-center'>Jadwal Pelajaran</p>
                            </div>

                            <Carousel
                                slides={DayCarouselItems}
                                SlideType={'Teacher'}
                                CaroType={'Teacher'}
                                initialIndex={computedDefaultIdx}
                                onChange={handleDayChange}
                            />

                            <div className='flex flex-col h-41.5 gap-2.5 mt-2.75 overflow-y-auto'>
                                {selectedDaySubjects.map((subject, i) => {
                                    const isActive = selectedKey !== null && selectedKey === subjectKey(subject);
                                    return (
                                        <button
                                            key={`${subject.Time}|${subject.subject}|${i}`}
                                            data-active={isActive}
                                            className='flex items-center shrink-0 h-9 rounded-[15px] text-coal-black bg-pale-blue data-[active=true]:bg-linear-to-b data-[active=true]:text-98-white data-[active=true]:from-light-blue data-[active=true]:to-deep-blue'
                                            onClick={() => setSelectedDaySubject(subject)}
                                        >
                                            <p className='ml-3.25 text-[14px] font-light'>{subject.Time}</p>
                                            <p className='w-58 text-[14px] font-light text-right mr-3.75 ml-auto'>
                                                {subject.subject}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div className='w-122.5 h-79.25 bg-98-white rounded-[15px]'>
                            <div className='flex bg-linear-to-r from-light-blue to-deep-blue rounded-t-[15px] w-full h-20.75'>
                                <p className='text-white font-bold text-[20px] ml-10 mt-5.75 h-7.5'>Kelas saat ini</p>
                            </div>
                            <div className='flex w-full mt-7.5 text-coal-black text-[15px] font-light'>
                                <div className='ml-7.25 w-85 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                                    <p>Mapel</p><p>:</p><p>{selectedDaySubject?.subject ?? 'none'}</p>
                                    <p>Kelas</p><p>:</p><p>{selectedDaySubject?.kelas ?? 'none'}</p>
                                    <p>Ruangan</p><p>:</p><p>{selectedDaySubject?.room_name ?? 'none'}</p>
                                    <p>Gedung</p><p>:</p><p>{selectedDaySubject?.gedung ?? 'none'}</p>
                                    <p>Waktu</p><p>:</p><p>{selectedDaySubject?.Time ?? 'none'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}