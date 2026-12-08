import Icon from '../../Components/icon';
import { useState, useRef, useEffect } from 'react';
import FolderWriteIcon from '../../assets/icons/GraphFile.svg?react';
import EditIcon from '../../assets/icons/Edit.svg?react';
import Maglass from '../../assets/icons/Glass.svg?react';
import Checkmark from '../../assets/icons/Checkmark.svg?react';
import api, { GenerateClass } from "../../api/SchoolApi";
import { generatePath, Navigate } from "react-router-dom";
import { getStudentNoEnroll } from '.';

function SuccessToast({ msg, onDone }) {
    useEffect(() => {
        const t = setTimeout(onDone, 2000);
        return () => clearTimeout(t);
    }, [onDone]);

    return (
        <div className="flex fixed inset-0 z-[60] pointer-events-none">
            <div className='flex flex-col items-center gap-4 m-auto bg-98-white rounded-[15px] px-10 py-8 shadow-2xl pointer-events-auto'>
                <Icon icon={Checkmark} iconClassName='w-17.75 h-15.75' boxClassName='' />
                <p className='text-[20px] text-coal-black'>{msg}</p>
            </div>
        </div>
    );
}

function ErrorToast({ msg, onDone }) {
    useEffect(() => {
        const t = setTimeout(onDone, 3000);
        return () => clearTimeout(t);
    }, [onDone]);

    return (
        <div className="flex fixed inset-0 z-[60] pointer-events-none">
            <div className='flex flex-col items-center gap-4 m-auto bg-98-white rounded-[15px] px-10 py-8 shadow-2xl pointer-events-auto border-2 border-red-500'>
                <p className='text-[20px] text-red-600'>{msg}</p>
            </div>
        </div>
    );
}

export async function getClass_Detail(ID) {
    const response = await api.get(`/admin/me/class-detail/${ID}`);
    return response.data;
}

export async function getStudentWithNoEnrolment() {
    const response = await api.get(`/admin/me/student/no_enroll`);
    return response.data;
}

export function getParams(Academic_Years) {
    const now = new Date();
    const year = now.getFullYear()
    const month = now.getMonth() + 1

    const prevyear_min = month >= 7 ? year : year - 1;
    const prevyear_max = month >= 7 ? year + 1 : year;

    const target_year_min = month >= 7 ? year + 1 : year;
    const target_year_max = month >= 7 ? year + 2 : year + 1;

    const prevyear_id = Academic_Years.find(y => y.year === `${prevyear_min}/${prevyear_max}`)?.year_id;
    const targetyear_id = Academic_Years.find(y => y.year === `${target_year_min}/${target_year_max}`)?.year_id;

    return {
        prev_academic_year_id: prevyear_id,
        target_academic_year_id: targetyear_id,
        entry_year: year,
    };
}

export async function Generate(data) {
    const form = getParams(data);
    return await GenerateClass(form.prev_academic_year_id, form.target_academic_year_id, form.entry_year);
}

export default function MappingMenu({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;

    return(<Content data={data}/>)
}

function SiswaList({ Class, OnClose }) {
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const q = Search.trim().toLowerCase();

    const FilteredDaftarSiswa = q ? Class.students.filter(s => (s.name || '').toLowerCase().includes(q) || String(s.nis ?? '').includes(q)) : Class.students;

    const DaftarSiswaUI = (
        FilteredDaftarSiswa.map((s) => (
            <div key={s.nis} className='p-4 grid grid-cols-[0.65fr_1.65fr_1fr_1fr_0.8fr] gap-x-6 items-center'>
                {s.profile_picture
                    ? <img src={s.profile_picture} alt={s.name} className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] object-cover' />
                    : <div className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800' />}
                <p className='text-left'>{s.name}</p>
                <p className='text-center'>{s.nis}</p>
                <p className='text-center'>{s.phone_number ?? '-'}</p>
            </div>
        ))
    )

    return(
        <div className='min-w-382.5'>
            <div className='flex flex-col bg-98-white h-187 w-full rounded-[15px] pl-22.5 pr-22.5 pb-22.5 '>
                <div className='flex gap-218 mt-7.5 min-h-9.25'>
                    <div className='flex bg-98-white rounded-[15px] min-h-full min-w-82.5 box-border p-1 border-2 border-pale-blue items-center'>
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
                        {Typing ? null : <Icon icon={Maglass} iconClassName='size-3.75' boxClassName='size-4.75' />}
                    </div>
                    <button className={`font-light text-[16px] text-deep-purple-blue bg-98-white border border-deep-purple-blue box-border rounded-[15px] text-center min-w-37.5 min-h-full hover:cursor-pointer`}onClick={OnClose}>
                        Kembali
                    </button>
                </div>

                <div className="grid grid-cols-[0.65fr_1.65fr_1fr_1fr_1fr_0.8fr] gap-x-6 p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                    <p className='ml-8'>Profile</p>
                    <p className='text-left'>Nama</p>
                    <p>NIP</p>
                    <p>Keahlian</p>
                    <p>No. Telepon</p>
                </div>

                <div className='flex flex-col overflow-y-auto'>
                    {DaftarSiswaUI}
                </div>
            </div>
        </div>
    )
}

function ClassList({Classes, OnClose, OnClassSelect}) {
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');

    const q = Search.trim().toLowerCase();
    const FilteredClass = q ? Classes.filter(c => (c.class_name || '').toLowerCase().includes(q) || String(c.class_id ?? '').includes(q)) : Classes;

    const ClassButtons = (
        FilteredClass.map((c) => (
            <button
                className='flex min-w-full bg-98-white rounded-[15px] min-h-22.5 items-center gap-8.25 hover:cursor-pointer'
                key={c.class_id}
                onClick={() => OnClassSelect(c.class_id)}
            >
                <Icon icon={FolderWriteIcon} boxClassName='ml-11.5 w-13.5 h-12.5' iconClassName='w-9.5 h-10.5'/>
                <p className='text-2xl font-light text-lesser-blue'>{c.class_name}</p>
            </button>
        ))
    )

    return(
        <div className='min-w-382.5 h-187.5'>
            <div className='flex bg-98-white rounded-[15px] min-h-9.25 w-90 box-border p-1 border-2 border-pale-blue items-center mb-6'>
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
                    placeholder="Masukan Nama Kelas"
                    type="text"
                    className='focus:outline-none ml-2 w-full min-w-0 h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal'
                />
                <Icon
                icon={Maglass}
                iconClassName='size-3.75'
                boxClassName={`shrink-0 size-4.75 ${Typing ? 'invisible' : 'visible'}`}
                />
            </div>
            
            <div className='flex flex-col gap-5 max-h-full overflow-y-auto'>
                {ClassButtons}
            </div>
        </div>
    )
}

function GenerateList({data}){
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const q = Search.trim().toLowerCase();

    const FilteredDaftarSiswa = q ? data.filter(s => (s.name || '').toLowerCase().includes(q) || String(s.nis ?? '').includes(q)) : data;

    const DaftarSiswaUI = (
        FilteredDaftarSiswa.map((s) => (
            <div key={s.nis} className='p-4 grid grid-cols-[0.65fr_1.65fr_1fr_1fr_0.8fr] gap-x-6 items-center'>
                {s.profile_picture
                    ? <img src={s.profile_picture} alt={s.name} className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] object-cover' />
                    : <div className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800' />}
                <p className='text-left'>{s.name}</p>
                <p className='text-center'>{s.nis}</p>
                <p className='text-center'>{s.phone_number ?? '-'}</p>
            </div>
        ))
    )

    return(
        <div className='min-w-382.5'>
            <div className='flex flex-col bg-98-white h-187 w-full rounded-[15px] pl-22.5 pr-22.5 pb-22.5 '>
                <div className='flex gap-218 mt-7.5 min-h-9.25'>
                    <div className='flex bg-98-white rounded-[15px] min-h-full min-w-82.5 box-border p-1 border-2 border-pale-blue items-center'>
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
                        {Typing ? null : <Icon icon={Maglass} iconClassName='size-3.75' boxClassName='size-4.75' />}
                    </div>
                </div>

                <div className="grid grid-cols-[0.65fr_1.65fr_1fr_1fr_1fr_0.8fr] gap-x-6 p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                    <p className='ml-8'>Profile</p>
                    <p className='text-left'>Nama</p>
                    <p>NIP</p>
                    <p>Keahlian</p>
                    <p>No. Telepon</p>
                </div>

                <div className='flex flex-col overflow-y-auto'>
                    {DaftarSiswaUI}
                </div>
            </div>
        </div>
    )
}

function Content({ data }) {
    const [ActiveClass, setActiveClass] = useState(null);
    const [SelectedClassID, setSelectedClassID] = useState(null);
    const [GeneratedClass, setGeneratedClass] = useState(data ? true : false);
    const [Unenrolled, setUnenrolled] = useState([]);
    const [Toast, setToast] = useState(null); // { type: 'success' | 'error', msg: string }
    const [Generating, setGenerating] = useState(false);

    const Classes = data.list_class_id.map((c) => c);

    useEffect(() => {
        if (!SelectedClassID) {
            setActiveClass(null);
            return;
        }
        let cancelled = false;
        getClass_Detail(SelectedClassID)
            .then(d => { if (!cancelled) setActiveClass(d); })
            .catch(() => { if (!cancelled) setActiveClass(null); });
        return () => { cancelled = true; };
    }, [SelectedClassID]);

    useEffect(() => {
        let cancelled = false;
        getStudentNoEnroll()
            .then(d => { if (!cancelled) setUnenrolled(d); })
            .catch(() => { if (!cancelled) setUnenrolled([]); });
        return () => { cancelled = true; };
    }, []);

    async function handleGenerate() {
        setGenerating(true);
        try {
            const result = await Generate(data.academic_year);

            if (result.errors?.enrolment) {
                setToast({ type: 'error', msg: 'Gagal generate kelas: ' + (result.errors.enrolment?.detail ?? result.errors.enrolment) });
                return;
            }
            if (result.errors?.teacherAssignment) {
                setToast({ type: 'error', msg: 'Kelas dibuat, tapi gagal assign guru: ' + (result.errors.teacherAssignment?.detail ?? result.errors.teacherAssignment) });
                return;
            }

            setToast({ type: 'success', msg: 'Kelas berhasil di-generate!' });
            setGeneratedClass(true);

            // refresh unenrolled list
            try {
                const fresh = await getStudentNoEnroll();
                setUnenrolled(fresh ?? []);
            } catch { /* ignore refresh error */ }
        } catch (err) {
            setToast({ type: 'error', msg: 'Terjadi kesalahan: ' + (err?.message ?? 'unknown') });
        } finally {
            setGenerating(false);
        }
    }

    return (
        <div className="w-383.5 min-h-screen flex flex-col gap-8">
            <div className="flex h-min-350 flex-col gap-5">
                {(!GeneratedClass || Unenrolled.length > 0) && (
                    <div className='fixed bottom-6 flex right-31.25 z-50 bg-light-blue w-337.5 h-30 rounded-[15px] items-center'>
                        <p className='ml-16 text-[20px] font-light text-98-white'>Selamat, {Unenrolled.length} Siswa baru terdaftar di sekolah</p>
                        <button
                            className='bg-white text-deep-blue font-bold text-[20px] rounded-[15px] w-73.25 h-15.25 mr-17 ml-auto disabled:opacity-50'
                            disabled={Generating}
                            onClick={handleGenerate}
                        >
                            {Generating ? 'Generating...' : 'Generate Kelas'}
                        </button>
                    </div>
                )}

                {Unenrolled.length > 0 && (<GenerateList data={Unenrolled} />)}

                {!ActiveClass && Classes && GeneratedClass && (<ClassList
                    Classes ={Classes}
                    OnClose={() => {
                    }}
                    OnClassSelect={(ClassID) => {
                        setSelectedClassID(ClassID);
                    }}
                />)}

                {ActiveClass && GeneratedClass && (<SiswaList
                    Class={ActiveClass}
                    OnClose={() => {
                        setSelectedClassID(null);
                    }}
                />)}
            </div>

            {Toast?.type === 'success' && (
                <SuccessToast msg={Toast.msg} onDone={() => setToast(null)} />
            )}
            {Toast?.type === 'error' && (
                <ErrorToast msg={Toast.msg} onDone={() => setToast(null)} />
            )}
        </div>
    );
}