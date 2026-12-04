import Icon from '../../../Components/icon';
import { useState, useRef, useEffect } from 'react';
import FolderWriteIcon from '../../../assets/icons/GraphFile.svg?react';
import Maglass from '../../../assets/icons/Glass.svg?react';
import api from "../../../api/SchoolApi";
import { Navigate } from "react-router-dom";

export async function getClasses(sub_id) {
    const response = await api.get(`/teacher/me/subjects/${sub_id}/classes`);
    return response.data;
}

export async function getSemesters(sub_id, class_id) {
    const [sem1, sem2] = await Promise.all([
        api.get(`/teacher/me/classes/${class_id}/subjects/${sub_id}/scores?semester=1`),
        api.get(`/teacher/me/classes/${class_id}/subjects/${sub_id}/scores?semester=2`),
    ]);
    return { semester1: sem1.data, semester2: sem2.data };
}

export default function ReportMenu({ data, loading, error }) {
    const [SelectedSubject, setSelectedSubject] = useState(null);
    const [SelectedClass, setSelectedClass] = useState(null); // store full object
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const [Classes, setClasses] = useState(null);

    // Scores state per semester
    const [Scores, setScores] = useState({ semester1: null, semester2: null });
    const [ScoresLoading, setScoresLoading] = useState(false);
    const [ScoresError, setScoresError] = useState(null);
    const [ActiveSemester, setActiveSemester] = useState(1); // 1 or 2
    const [Editing, setEditing] = useState(false); // 1 or 2
    // Fetch classes when subject changes
    useEffect(() => {
        if (!SelectedSubject?.subject_id) {
            setClasses(null);
            return;
        }
        let cancelled = false;
        getClasses(SelectedSubject.subject_id)
            .then(d => { if (!cancelled) setClasses(d); })
            .catch(() => { if (!cancelled) setClasses(null); });
        return () => { cancelled = true; };
    }, [SelectedSubject]);

    // Fetch scores when subject AND class are selected
    useEffect(() => {
        if (!SelectedSubject?.subject_id || !SelectedClass?.class_id) {
            setScores({ semester1: null, semester2: null });
            return;
        }
        let cancelled = false;
        setScoresLoading(true);
        setScoresError(null);
        getSemesters(SelectedSubject.subject_id, SelectedClass.class_id)
            .then(d => {
                if (!cancelled) setScores(d);
            })
            .catch(err => {
                if (!cancelled) setScoresError(err);
            })
            .finally(() => {
                if (!cancelled) setScoresLoading(false);
            });
        return () => { cancelled = true; };
    }, [SelectedSubject, SelectedClass]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;

    // Pick which semester's list to show
    const semesterKey = ActiveSemester === 1 ? 'semester1' : 'semester2';
    const studentsRaw = Scores[semesterKey] ?? [];

    // Normalize field names — adjust based on your API shape
    const Students = studentsRaw.map(s => ({
        NIS: s.nis ?? s.NIS ?? s.student_nis,
        Nama: s.name ?? s.student_name ?? s.full_name ?? '',
        PP: s.profile_picture ?? null,
        UTS: s.uts ?? s.UTS ?? null,
        UAS: s.uas ?? s.UAS ?? null,
        Tugas: s.tugas ?? s.assignment ?? s.Tugas ?? null,
    }));

    const q = Search.trim().toLowerCase();
    const filteredStudents = q
        ? Students.filter(s =>
            (s.Nama || '').toLowerCase().includes(q) || String(s.NIS ?? '').includes(q))
        : Students;

    const Path = SelectedSubject
        ? `/${SelectedSubject.subject_name}${SelectedClass ? `/${SelectedClass.class_name}` : ''}`
        : '/';

    const SubjectList = data.map((s) => (
        <button
            key={s.subject_id ?? s.subject_name}
            className="shrink-0 h-20 w-full flex bg-98-white rounded-[15px] items-center hover:bg-90-white"
            onClick={() => {
                setSelectedSubject(s);
                setSelectedClass(null);
            }}
        >
            <Icon icon={FolderWriteIcon} boxClassName="size-12.5" iconClassName="size-12.75 ml-11.75" />
            <p className="font-light text-2xl text-lesser-blue ml-21.75">{s.subject_name}</p>
        </button>
    ));

    const ClassList = Classes ? Classes.map((c) => (
        <button
            key={c.class_id}
            className="shrink-0 h-20 w-full flex bg-98-white rounded-[15px] items-center hover:bg-90-white"
            onClick={() => setSelectedClass(c)}   // store the object, not the name
        >
            <Icon icon={FolderWriteIcon} boxClassName="size-12.5" iconClassName="size-12.75 ml-11.75" />
            <p className="font-light text-2xl text-lesser-blue ml-21.75">{c.class_name}</p>
        </button>
    )) : null;

    const EditMenu = (
        <div className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-150.25 h-128 m-auto z-50 bg-98-white rounded-[15px]'>
                <div className='flex rounded-t-[15px] h-22.5 bg-linear-to-r from-98-white to-deep-blue'>
                    <p className='ml-8.5 mt-7.5 text-coal-black text-[20px]'>Editing Nama</p>
                </div>
                <div className='grid grid-cols-[0.4fr_0.1fr_2.5fr] gap-y-5 gap-x-5 text-[20px] text-coal-black p-7.5'>
                    <p>Tugas</p><p>:</p>
                    <div className='rounded-[15px] border border-pale-blue pl-5 pr-5'>
                        <input className='h-full w-full focus:outline-none text-[20px] text-coal-black font-normal' />
                    </div>
                    <p>UTS</p><p>:</p>
                    <div className='flex items-start rounded-[15px] border border-pale-blue pl-5 pr-5'>
                        <input className='h-full w-full focus:outline-none text-[20px] text-coal-black font-normal' />
                    </div>
                    <p>UAS</p><p>:</p>
                    <div className='flex items-start rounded-[15px] border border-pale-blue pl-5 pr-5'>
                        <input className='h-full w-full focus:outline-none text-[20px] text-coal-black font-normal' />
                    </div>
                    <p>Note</p><p>:</p>
                    <div className='flex items-start rounded-[15px] border border-pale-blue pl-5 pr-5 h-23'>
                        <textarea
                            className="h-full w-full resize-none bg-transparent pt-2 focus:outline-none text-[20px] text-coal-black font-normal leading-tight"
                            rows={1} />
                    </div>
                </div>
                <div className='flex w-full gap-30 justify-center mb-8 mt-auto text-white text-[20px] font-medium'>
                    <button className='hover:cursor-pointer rounded-[15px] w-45 h-15 bg-no-red'><p>Batal</p></button>
                    <button className='hover:cursor-pointer rounded-[15px] w-45 h-15 bg-yes-green'><p>Simpan</p></button>
                </div>
            </div>
        </div>
    );

    const ReportMenu = (
        <div className='flex flex-col bg-98-white h-187 w-full rounded-[15px] pl-25 pr-25 pb-25'>
            <div className='flex items-center gap-4'>
                <div className='flex bg-98-white rounded-[15px] w-127.5 h-9.25 p-2 border-2 border-pale-blue mt-9.5'>
                    <input
                        ref={inputRef}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                setSearch(Query);
                                inputRef.current?.blur();
                                setTyping(false);
                            }
                        }}
                        onBlur={() => setTyping(false)}
                        onFocus={() => setTyping(true)}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            if (e.target.value === '') setSearch('');
                        }}
                        placeholder="Masukan Nama Siswa"
                        type="text"
                        className='focus:outline-none ml-2 w-full h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal'
                    />
                    {Typing ? null : <Icon icon={Maglass} iconClassName='ml-auto mr-auto' boxClassName='' />}
                </div>

                <div className='mt-9.5 flex rounded-[15px] border border-deep-purple-blue overflow-hidden h-9.25'>
                    <button
                        onClick={() => setActiveSemester(1)}
                        className={`px-4 text-[16px] ${ActiveSemester === 1 ? 'bg-deep-purple-blue text-98-white' : 'bg-98-white text-deep-purple-blue'}`}
                    >
                        Semester 1
                    </button>
                    <button
                        onClick={() => setActiveSemester(2)}
                        className={`px-4 text-[16px] ${ActiveSemester === 2 ? 'bg-deep-purple-blue text-98-white' : 'bg-98-white text-deep-purple-blue'}`}
                    >
                        Semester 2
                    </button>
                </div>
                <div className='flex gap-2.25 ml-auto mr-0'>
                  <button
                    className='mt-9.5 w-26.25 h-9.25 rounded-[15px] border border-deep-purple-blue text-deep-purple-blue font-light'
                    onClick={() => { setSelectedClass(null); setSelectedSubject(null); }}
                    >
                        <p>Kembali</p>
                    </button>
                    <button className='mt-9.5 w-26.25 h-9.25 rounded-[15px] bg-deep-purple-blue text-98-white font-light'><p>Simpan</p></button>  
                </div>
                
            </div>

            <div className="grid grid-cols-[auto_1fr_8rem_6rem_6rem_6rem_6rem] gap-x-6 p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                <p className='ml-8'>Profile</p>
                <p className='text-left'>Nama Lengkap</p>
                <p>NIS</p>
                <p>UTS</p>
                <p>UAS</p>
                <p>Tugas</p>
                <p>Aksi</p>
            </div>

            <div className='flex flex-col overflow-y-auto'>
                {ScoresLoading && <p className='p-4'>Memuat nilai...</p>}
                {ScoresError && <p className='p-4 text-no-red'>Gagal memuat nilai: {ScoresError.message}</p>}
                {!ScoresLoading && !ScoresError && filteredStudents.length === 0 && (
                    <p className='p-4'>Tidak ada siswa / nilai untuk semester ini.</p>
                )}
                {!ScoresLoading && !ScoresError && filteredStudents.map((s, i) => (
                    <div key={s.NIS ?? i} className='p-4 grid grid-cols-[auto_1fr_8rem_6rem_6rem_6rem_6rem] gap-x-6 items-center'>
                        {s.PP
                            ? <img src={s.PP} alt={s.Nama} className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] object-cover' />
                            : <div className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800' />}
                        <p className='text-left'>{s.Nama}</p>
                        <p className='text-center'>{s.NIS}</p>
                        <p className='text-center'>{s.UTS ?? '-'}</p>
                        <p className='text-center'>{s.UAS ?? '-'}</p>
                        <p className='text-center'>{s.Tugas ?? '-'}</p>
                        <button className='rounded-[15px] w-18 h-17 bg-yes-green hover:cursor-pointer'
                            onClick={() => setEditing(true)}
                        >
                            <Icon boxClassName='' iconClassName='' icon={FolderWriteIcon}/>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-383.5 h-full flex flex-col gap-8">
            <div className="w-full h-6 ml-5">
                <p className="text-[20px] font-medium">{Path}</p>
            </div>
            <div className="flex flex-col gap-6">
                {/* Show drill-down: subject → class → report */}
                {!SelectedSubject && SubjectList}
                {SelectedSubject && !SelectedClass && ClassList}
                {SelectedSubject && SelectedClass && ReportMenu}
            </div>
            <div>{Editing ?? EditMenu}</div>
        </div>
    );
}