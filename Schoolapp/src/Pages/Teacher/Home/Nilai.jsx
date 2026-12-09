import Icon from '../../../Components/icon';
import { useState, useRef, useEffect } from 'react';
import FolderWriteIcon from '../../../assets/icons/GraphFile.svg?react';
import EditIcon from '../../../assets/icons/Edit.svg?react';
import Maglass from '../../../assets/icons/Glass.svg?react';
import api, { updateReportData } from "../../../api/SchoolApi";
import { readCachedPfp, downloadAllPfps } from '../../../utils/pfpCache';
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

function usePfps(students) {
    const [pfpMap, setPfpMap] = useState({});

    const urls = useMemo(
        () => Array.from(new Set(students.map(s => s.PP).filter(Boolean))),
        [students]
    );

    useEffect(() => {
        if (urls.length === 0) { setPfpMap({}); return; }

        const immediate = {};
        const missing = [];
        for (const url of urls) {
            const hit = readCachedPfp(`dashboard:${url}`);
            if (hit) immediate[url] = hit;
            else missing.push(url);
        }
        setPfpMap(immediate);
        if (missing.length === 0) return;

        let cancelled = false;
        downloadAllPfps(missing).then(map => {
            if (!cancelled) setPfpMap(prev => ({ ...prev, ...map }));
        });

        return () => { cancelled = true; };
    }, [urls]);

    return pfpMap;
}

export default function ReportMenu({data, loading, error}){
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    return (<Content data={data}/>);
}

function EditMenu({ Student, onClose, onSaved, Sub_ID, Kelas, Semester }) {
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);

    const initial = {
        Tugas: String(Student?.Tugas ?? ''),
        UTS:   String(Student?.UTS   ?? ''),
        UAS:   String(Student?.UAS   ?? ''),
        Notes: String(Student?.Notes ?? ''),
    };

    const [Tugas, setTugas] = useState(initial.Tugas);
    const [UTS,   setUTS]   = useState(initial.UTS);
    const [UAS,   setUAS]   = useState(initial.UAS);
    const [Notes, setNotes] = useState(initial.Notes);

    const dirtyClass = (value, original) => value === original ? 'text-coal-black' : 'text-ash-grey';

    const SaveReport = async () => {
        if (!Student?.NIS) {
            alert("NIS siswa tidak ditemukan");
            return;
        }

        const UpdateData = {
            nis: Student.NIS,
            uts: Number(UTS) || 0,
            uas: Number(UAS) || 0,
            tugas: Number(Tugas) || 0,
            teacher_note: Notes ?? '',
        };

        const FormPayload = {
            ReportObject: UpdateData,
            Subject_ID: Sub_ID,
            Class_ID: Kelas,
            semester: Semester,
        };

        try {
            setSaving(true);
            setSaveError(null);
            const result = await updateReportData(FormPayload);
            console.log("report update response:", result);
            onSaved?.();
            onClose?.();
        } catch (err) {
            console.error("report update failed:", err);
            const detail = err?.response?.data?.detail;

            if (Array.isArray(detail)) {
                console.error("validation errors:", detail);
                setSaveError(detail.map(d => `${d.loc?.join('.')}: ${d.msg}`).join('; '));
            } else {
                setSaveError(typeof detail === "string" ? detail : "Update gagal. Coba lagi.");
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-202.5 h-112.5 m-auto z-50 bg-98-white rounded-[15px] overflow-hidden'>
                <div className='flex rounded-t-[15px] w-230 h-22.5 bg-linear-to-r from-light-blue to-deep-blue'>
                    <p className='ml-8.5 mt-7.5 text-98-white text-[20px]'>
                        Editing {Student?.Nama ?? '-'}
                    </p>
                </div>
                <div className='flex ml-15 mr-15 mt-7.5 mb-7.5 gap-12.5'>
                    <div className='w-47.5 h-37.5 grid grid-cols-[0.4fr_0.1fr_2.5fr] gap-5 text-[20px]'>
                        <p>Tugas</p><p>:</p>
                        <div className='rounded-[15px] border-2 border-pale-blue box-border pl-5 pr-5'>
                            <input
                                value={Tugas}
                                onChange={(e) => setTugas(e.target.value)}
                                className={`h-full w-full focus:outline-none text-[20px] font-normal ${dirtyClass(Tugas, initial.Tugas)}`}
                            />
                        </div>

                        <p>UTS</p><p>:</p>
                        <div className='flex items-start rounded-[15px] border-2 box-border border-pale-blue pl-5 pr-5'>
                            <input
                                value={UTS}
                                onChange={(e) => setUTS(e.target.value)}
                                className={`h-full w-full focus:outline-none text-[20px] font-normal ${dirtyClass(UTS, initial.UTS)}`}
                            />
                        </div>
                    
                        <p>UAS</p><p>:</p>
                        <div className='flex items-start rounded-[15px] border-2 box-border border-pale-blue pl-5 pr-5'>
                            <input
                                value={UAS}
                                onChange={(e) => setUAS(e.target.value)}
                                className={`h-full w-full focus:outline-none text-[20px] font-normal ${dirtyClass(UAS, initial.UAS)}`}
                            />
                        </div>
                    </div>
                    <div className='flex flex-col w-112.5 h-52.5 text-[20px]'>
                        <p className='w-full'>Note :</p>
                        <div className='flex w-112.5 h-42.5 items-start rounded-[15px] border-2 box-border border-pale-blue pl-5 pr-5 pt-6'>
                            <textarea
                                value={Notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className={`h-full w-full resize-none bg-transparent focus:outline-none font-normal leading-tight ${dirtyClass(Notes, initial.Notes)}`}
                                rows={1}
                            />
                        </div>
                    </div>
                </div>
                
                    
                

                {saveError && (
                    <p className='px-7.5 text-no-red text-sm'>{saveError}</p>
                )}

                <div className='flex w-full gap-30 justify-center mb-8 mt-auto text-white text-[20px] font-medium'>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={onClose}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] w-75 h-15 bg-no-red'
                    >
                        <p>Batal</p>
                    </button>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={SaveReport}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] w-75 h-15 bg-yes-green'
                    >
                        <p>{saving ? "Menyimpan..." : "Simpan"}</p>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Content({ data }) {
    const [SelectedSubject, setSelectedSubject] = useState(null);
    const [SelectedClass, setSelectedClass] = useState(null); // store full object
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const [Classes, setClasses] = useState(null);
    const [EditingId, setEditingId] = useState(null);

    const [Scores, setScores] = useState({ semester1: null, semester2: null });
    const [ScoresLoading, setScoresLoading] = useState(false);
    const [ScoresError, setScoresError] = useState(null);
    const [ActiveSemester, setActiveSemester] = useState(1);
    const [Editing, setEditing] = useState(false);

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

    const semesterKey = ActiveSemester === 1 ? 'semester1' : 'semester2';
    const studentsRaw = Scores[semesterKey] ?? [];

    const Students = studentsRaw.map(s => ({
        NIS: s.nis ?? s.NIS ?? s.student_nis,
        Nama: s.name ?? s.student_name ?? s.full_name ?? '',
        PP: s.profile_picture ?? null,
        UTS: s.uts ?? s.UTS ?? null,
        UAS: s.uas ?? s.UAS ?? null,
        Tugas: s.tugas ?? null,
        Notes: s.teacher_note ?? null,
    }));
    const PfpMap = usePfps(Students);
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

                <div className='mt-9.5 ml-4 flex rounded-[15px] border border-deep-purple-blue overflow-hidden h-9.25'>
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
                <button
                    className='mt-9.5 w-26.25 h-9.25 ml-auto mr-0 rounded-[15px] border border-deep-purple-blue text-deep-purple-blue font-light'
                    onClick={() => { setSelectedClass(null); setSelectedSubject(null); }}
                    >
                        <p>Kembali</p>
                </button>
                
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
                        {PfpMap[s.PP]
                            ? <img src={PfpMap[s.PP]} alt={s.Nama} className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] object-cover' />
                            : <div className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800' />}
                        <p className='text-left'>{s.Nama}</p>
                        <p className='text-center'>{s.NIS}</p>
                        <p className='text-center'>{s.UTS ?? '-'}</p>
                        <p className='text-center'>{s.UAS ?? '-'}</p>
                        <p className='text-center'>{s.Tugas ?? '-'}</p>
                        <button className='rounded-[15px] w-18 h-17 bg-yes-green hover:cursor-pointer justify-center items-center'
                            onClick={() => {
                                setEditingId(s.NIS);
                                setEditing(true);
                            }
                                }
                        >
                            <Icon boxClassName='size-10' iconClassName='size-6.75' icon={EditIcon}/>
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
            <div>{Editing && EditingId && (<EditMenu onClose={() => {
                    setEditing(false);
                    setEditingId(null);
                }}
                Student={Students.find(s => s.NIS === EditingId)}
                Semester={ActiveSemester}
                Sub_ID={SelectedSubject.subject_id}
                Kelas={SelectedClass.class_id}
                />)}
            </div>
        </div>
    );
}