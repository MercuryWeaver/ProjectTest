import Icon from '../../Components/icon';
import { useState, useRef, useEffect, useMemo } from 'react';
import FolderWriteIcon from '../../assets/icons/GraphFile.svg?react';
import EditIcon from '../../assets/icons/Edit.svg?react';
import Maglass from '../../assets/icons/Glass.svg?react';
import api, { updateTeacher, deleteTeacher, addTeacher } from "../../api/SchoolApi";
import { Navigate, useNavigate } from "react-router-dom";
import placeholderimg from '../../assets/Images/placeholder.png';
import ArrowDownThin from '../../assets/icons/ArrowDownThin.svg?react';
import Warn from '../../assets/icons/Warn.svg?react';
import Checkmark from '../../assets/icons/Checkmark.svg?react';
import FileGraph from '../../assets/icons/GraphFile.svg?react';
import Trash from '../../assets/icons/trash.svg?react';

export async function getStudentClass(c_id){
    const response = await api.get(`/admin/me/class-detail/${c_id}`);
    return response.data;
}

export async function getDropDowns() {
    const response = await api.get("/admin/me/dropdown");
    return response.data;
}

export default function MappingKelasMenu({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    return <Content data={data} />;
}

// ---- Toast ----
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

function SiswaList({ data, onGenerate }) {
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const [EditingId, setEditingId] = useState(null);
    const [Editing, setEditing] = useState(false);
    const [SelectedForDeletion, setSelectedForDeletion] = useState(null);
    const [Adding, setAdding] = useState(null);
    const [Toast, setToast] = useState(null);

    // console.log(data);
    const Students = data.students.map(s => ({
        NIS: s.nis,
        Nama: s.name ?? '',
        PP: s.profile_picture ?? null,
        Sex: s.sex ?? null,
        PhoneNumber: s.phone_number ?? null,
        Faith: s.faith   ?? null,
        Alamat: s.address ?? '',
        DOB: s.dob ?? null,
        POB: s.pob ?? null,
    }));
    console.log(Students);
    const q = Search.trim().toLowerCase();
    const filteredStudents = q ? Students.filter(s => (s.Nama || '').toLowerCase().includes(q) || String(t.NIP ?? '').includes(q)) : Students;

    const showToast = (msg) => setToast(msg);

    return (
        <div className="w-383.5 h-full flex flex-col gap-8 grow">
            <div className='flex flex-col bg-98-white h-187 w-full rounded-[15px] pl-25 pr-25 pb-25'>
                <div className='flex items-center gap-4'>
                    <div className='flex bg-98-white rounded-[15px] w-127.5 h-9.25 box-border p-1 border-2 border-pale-blue mt-9.5'>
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
                            placeholder="Masukan Nama Guru"
                            type="text"
                            className='focus:outline-none ml-2 w-full h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal'
                        />
                        {Typing ? null : <Icon icon={Maglass} iconClassName='ml-auto mr-auto' boxClassName='' />}
                    </div>
                    <button onClick={onClose} className='w-26.25 h-9.5 border rounded-[15px] border-deep-purple-blue text-deep-purple-blue text-[20px] mr-0 ml-auto hover:cursor-pointer'>Kembali</button>
                </div>

                <div className="grid grid-cols-[0.65fr_1.65fr_1fr_1fr_1fr_0.8fr] gap-x-6 p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                </div>

                <div className='flex flex-col overflow-y-auto'>
                    {filteredStudents.map((s, i) => (
                        <div key={s.NIS ?? i} className='p-4 grid grid-cols-[0.65fr_1.65fr_1fr_1fr_1fr_0.8fr] gap-x-6 items-center'>
                            {s.PP
                                ? <img src={s.PP} alt={s.Nama} className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] object-cover' />
                                : <div className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800' />}
                            <p className='text-left'>{s.Nama}</p>
                            <p className='text-center'>{s.NIS}</p>
                            <p className='text-center'>{s.UTS ?? '-'}</p>
                            <p className='text-center'>{s.PhoneNumber ?? '-'}</p>
                            <div className='flex gap-5'>
                                <button className='rounded-[15px] w-18 h-17 bg-yes-green hover:cursor-pointer justify-center items-center'
                                    onClick={() => {
                                        setEditingId(s.NIS);
                                        setEditing(true);
                                    }}
                                >
                                    <Icon boxClassName='size-10' iconClassName='size-6.75' icon={EditIcon} />
                                </button>
                                <button className='rounded-[15px] w-18 h-17 bg-no-red hover:cursor-pointer justify-center items-center'
                                    onClick={() => {
                                        setSelectedForDeletion(s.NIS);
                                    }}
                                >
                                    <Icon boxClassName='size-10' iconClassName='size-6.75' icon={Trash} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {Editing && EditingId && (
                <EditMenu
                    onClose={() => {
                        setEditing(false);
                        setEditingId(null);
                    }}
                    Student={Students.find(s => s.NIS === EditingId)}
                    onSaved={() => showToast("Berhasil memperbarui guru")}
                />
            )}

            {Adding && (
                <AddMenu
                    onClose={() => setAdding(null)}
                    onSaved={() => showToast("Berhasil menambah guru")}
                />
            )}

            {SelectedForDeletion && (
                <ConfirmDelete
                    NIP={SelectedForDeletion}
                    onClose={() => setSelectedForDeletion(null)}
                    onDeleted={() => showToast("Berhasil menghapus guru")}
                />
            )}

            {Toast && (
                <SuccessToast msg={Toast} onDone={() => {setToast(null); window.location.reload(false);}} />
            )}
        </div>
    );
}

function Content({ data }){
    const navigate = useNavigate();
    const [JurusanXpan, setJurusanXpan] = useState(false);
    const [KelasXpan, setKelasXpan] = useState(false);
    const [JurusanFilter, setJurusanFilter] = useState(null);
    const [KelasFilter, setKelasFilter] = useState(null);
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const [EditingId, setEditingId] = useState(null);
    const [Editing, setEditing] = useState(false);
    const [SelectedForDeletion, setSelectedForDeletion] = useState(null);
    const [Adding, setAdding] = useState(null);
    const [Toast, setToast] = useState(null);

    const showToast = (msg) => setToast(msg);
    const ClassList = data.map(s => (
        <button key={s.NIS}
            className='shrink-0 flex w-383.5 h-20 bg-98-white rounded-[15px] hover:cursor-pointer hover:bg-98-white/50'
            onClick={() => {
                setCurClassID(s.NIS);
            }}
        >
            <Icon icon={FileGraph} iconClassName='[&_path]:w-8.5 [&_path]:h-10.5' boxClassName='ml-11.75 mt-3.75 mb-auto size-12.5'></Icon>
            <p className='text-2xl font-light text-lesser-blue mt-5.25 mb-auto h-13.25 ml-9'>{c.class_name}</p>
            
        </button>
    ))

    return (
        <div className="w-383.5 h-full flex flex-col gap-8">
            <SiswaList data={CurClass} onGenerate={showToast("Berhasil Generate Class")}/>
            <div className='flex w-337.75 h-30 bg-light-blue rounded-[15px] items-center'>
                <p className='text-white text-[20px] ml-16'>Selamat, ${} baru terdaftar di sekolah</p>
                <button className='text-deep-blue font-bold bg-white hover:cursor-pointer text-center ml-auto mr-18'>Generate Kelas</button>
            </div>
        </div>
    );
}