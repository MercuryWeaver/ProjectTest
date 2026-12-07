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

export default function GuruListMenu({ data, loading, error }) {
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

function EditMenu({ Student, onClose, onSaved }) {
    console.log(Student);
    const navigate = useNavigate();
    const [dropdown, setDropdown] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);
    const [XpanFaith, setXpanFaith] = useState(false);
    const [XpanSex, setXpanSex] = useState(false);
    const [XpanDay, setXpanDay] = useState(false);
    const [XpanMonth, setXpanMonth] = useState(false);
    const [XpanYear, setXpanYear] = useState(false);

    const [DOBDAY, setDOBDAY]     = useState('');
    const [DOBMONTH, setDOBMONTH] = useState('');
    const [DOBYEAR, setDOBYEAR]   = useState('');

    const MONTHS = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];

    const currentYear = new Date().getFullYear();
    const YEARS = Array.from({ length: currentYear - 1940 + 1 }, (_, i) => currentYear - i);

    const daysInMonth = useMemo(() => {
        if (!DOBMONTH || !DOBYEAR) return 31;
        return new Date(Number(DOBYEAR), Number(DOBMONTH), 0).getDate();
    }, [DOBMONTH, DOBYEAR]);

    const DAYS = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    useEffect(() => {
        if (DOBDAY && Number(DOBDAY) > daysInMonth) setDOBDAY('');
    }, [daysInMonth, DOBDAY]);

    const NewDOB = useMemo(() => {
        if (!DOBDAY || !DOBMONTH || !DOBYEAR) return '';
        const d = new Date(Number(DOBYEAR), Number(DOBMONTH) - 1, Number(DOBDAY));
        if (
            d.getFullYear() !== Number(DOBYEAR) ||
            d.getMonth() !== Number(DOBMONTH) - 1 ||
            d.getDate() !== Number(DOBDAY)
        ) return '';
        return d.toISOString().slice(0, 10);
    }, [DOBDAY, DOBMONTH, DOBYEAR]);

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                const Dropdown = await getDropDowns();
                if (cancelled) return;
                setDropdown(Dropdown);
            } catch (err) {
                if (cancelled) return;
                const message = err?.message ?? String(err);
                navigate("/Ooops", { state: { message }, replace: true });
            }
        }

        load();
        return () => { cancelled = true; };
    }, [navigate]);

    const initial = {
        Nama:        String(Student?.Nama        ?? ''),
        Sex:         String(Student?.Sex         ?? ''),
        Faith:       String(Student?.Faith       ?? ''),
        Email:       String(Student?.Email       ?? ''),
        PhoneNumber: String(Student?.PhoneNumber ?? ''),
        Alamat:      String(Student?.Alamat      ?? ''),
        DOB:         String(Student?.DOB         ?? ''),
        POB:         String(Student?.POB         ?? ''),
    };

    const [Nama, setNama]               = useState(initial.Nama);
    const [Email, setEmail]             = useState(initial.Email);
    const [PhoneNumber, setPhoneNumber] = useState(initial.PhoneNumber);
    const [Sex, setSex]                 = useState(initial.Sex);
    const [Faith, setFaith]             = useState(initial.Faith);
    const [Alamat, setAlamat]           = useState(initial.Alamat);
    const [POB, setPOB]                 = useState(initial.POB);

    // Initialize DOB parts from Teacher.DOB (ISO string)
    useEffect(() => {
        if (!Student?.DOB) return;
        const d = new Date(Student.DOB);
        if (isNaN(d.getTime())) return;
        setDOBDAY(String(d.getDate()));
        setDOBMONTH(String(d.getMonth() + 1));
        setDOBYEAR(String(d.getFullYear()));
    }, [Student?.DOB]);

    const dirtyClass = (value, original) =>
        value === original ? 'text-coal-black' : 'text-ash-grey';

    const SaveStudent = async () => {
        const UpdateData = {
            nama: Nama,
            sex: Sex,
            faith: Faith,
            email: Email,
            phone_number: PhoneNumber,
            alamat: Alamat,
            dob: NewDOB,
            pob: POB,
        };

        try {
            setSaving(true);
            setSaveError(null);
            updateTeacher(Student.NIP, UpdateData);
            onSaved?.();
            onClose?.();
        } catch (err) {
            console.error("teacher update failed:", err);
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

    const SexDropDown = (
        <div className='flex flex-col '>
            {dropdown?.sex?.map((s) => (
                <button
                    type="button"
                    key={s}
                    className="flex flex-col text-left px-8 py-2 hover:bg-ash-grey/20"
                    onClick={() => {
                        setSex(s);
                        setXpanSex(false);
                    }}
                >
                    {s}
                </button>
            ))}
        </div>
    );

    const FaithDropDown = (
        <div className='flex flex-col'>
            {dropdown?.faith?.map((f) => (
                <button
                    type="button"
                    key={f}
                    className="flex flex-col text-left px-8 py-2 hover:bg-ash-grey/20"
                    onClick={() => {
                        setFaith(f);
                        setXpanFaith(false);
                    }}
                >
                    {f}
                </button>
            ))}
        </div>
    );

    const DayDropDown = (
        <div className='flex flex-col max-h-64 overflow-y-auto'>
            {DAYS.map((d) => (
                <button
                    type="button"
                    key={d}
                    className="text-left px-4 py-2 hover:bg-ash-grey/20"
                    onClick={() => { setDOBDAY(String(d)); setXpanDay(false); }}
                >
                    {d}
                </button>
            ))}
        </div>
    );

    const MonthDropDown = (
        <div className='flex flex-col'>
            {MONTHS.map((m, i) => (
                <button
                    type="button"
                    key={m}
                    className="text-left px-4 py-2 hover:bg-ash-grey/20"
                    onClick={() => { setDOBMONTH(String(i + 1)); setXpanMonth(false); }}
                >
                    {m}
                </button>
            ))}
        </div>
    );

    const YearDropDown = (
        <div className='flex flex-col max-h-64 overflow-y-auto'>
            {YEARS.map((y) => (
                <button
                    type="button"
                    key={y}
                    className="text-left px-4 py-2 hover:bg-ash-grey/20"
                    onClick={() => { setDOBYEAR(String(y)); setXpanYear(false); }}
                >
                    {y}
                </button>
            ))}
        </div>
    );

    const dobField = ({ label, value, open, setOpen, panel }) => (
        <div className={`relative min-w-0 ${open ? 'z-30' : 'z-10'}`}>
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                className={`relative z-50 flex h-15 w-full min-w-0 overflow-hidden bg-98-white hover:cursor-pointer items-center border-2 box-border border-ash-grey/25 transition-[border-radius] duration-300 ${
                    open ? 'rounded-t-[15px] rounded-b-none border-b-0' : 'rounded-[15px]'
                }`}
            >
                <p className={`ml-4 mr-2 text-[18px] truncate min-w-0 flex-1 text-left ${value ? '' : 'text-ash-grey font-light'}`}>
                    {value || label}
                </p>
                <Icon
                    icon={ArrowDownThin}
                    boxClassName="size-5 mr-2 shrink-0"
                    iconClassName={`transition-transform duration-100 ${open ? '-rotate-90' : 'rotate-90'}`}
                />
            </button>
            <div className={`absolute inset-x-0 top-full z-40 overflow-hidden rounded-b-[15px] shadow-lg bg-98-white border-2 border-t-0 border-ash-grey/25 box-border transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                {panel}
            </div>
        </div>
    );

    return (
        <div className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-300 h-240 m-auto z-50 bg-98-white rounded-[15px] overflow-hidden'>
                <div className='flex rounded-t-[15px] w-full h-22.5 bg-linear-to-r from-light-blue to-deep-blue'>
                    <p className='ml-8.5 mt-7.5 text-98-white text-[20px]'>
                        Editing {initial?.Nama ?? '-'}
                    </p>
                </div>

                <div className='flex gap-12.5'>
                    <img
                        src={Student?.PP ?? placeholderimg}
                        className='shrink-0 mt-45.5 ml-22.5 w-52.5 h-70 rounded-[15px] object-cover'
                    />

                    <div className='mt-7.5 ml-15.25 flex flex-col w-192.5 h-175 gap-2.5 text-[20px]'>
                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>NIS</p><p className='flex h-full items-center'>:</p><p className='flex h-full items-center pl-3'>{Student?.NIS}</p>
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Nama</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Nama}
                                onChange={(e) => setNama(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-norma border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(Nama, initial.Nama)}`}
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Kelamin</p><p className='flex h-full items-center'>:</p>
                            <div className={`relative ${XpanSex ? 'z-30' : 'z-10'}`}>
                                <button
                                    type="button"
                                    onClick={() => setXpanSex(v => !v)}
                                    className={`relative z-50 flex h-15 w-full min-w-0 overflow-hidden bg-98-white hover:cursor-pointer items-center border-2 box-border border-ash-grey/25 transition-[border-radius] duration-300 ${
                                        XpanSex ? 'rounded-t-[15px] rounded-b-none border-b-0' : 'rounded-[15px]'
                                    }`}
                                >
                                    <p className='ml-8 text-[20px]'>{Sex}</p>
                                    <Icon
                                        icon={ArrowDownThin}
                                        boxClassName="size-6 mr-3.75 ml-auto"
                                        iconClassName={`transition-transform duration-100 ${XpanSex ? '-rotate-90' : 'rotate-90'}`}
                                    />
                                </button>
                                <div className={`absolute inset-x-0 top-full z-40 overflow-hidden rounded-b-[15px] shadow-lg bg-98-white transition-all duration-300 ${XpanSex ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    {SexDropDown}
                                </div>
                            </div>
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Nomor Telepon</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={PhoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-norma border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(PhoneNumber, initial.PhoneNumber)}`}
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Agama</p><p className='flex h-full items-center'>:</p>
                            <div className={`relative ${XpanFaith ? 'z-30' : 'z-10'}`}>
                                <button
                                    type="button"
                                    onClick={() => setXpanFaith(v => !v)}
                                    className={`relative z-50 flex h-15 w-full min-w-0 overflow-hidden bg-98-white hover:cursor-pointer items-center border-2 box-border border-ash-grey/25 transition-[border-radius] duration-300 ${
                                        XpanFaith ? 'rounded-t-[15px] rounded-b-none border-b-0' : 'rounded-[15px]'
                                    }`}
                                >
                                    <p className='ml-8 text-[20px]'>{Faith}</p>
                                    <Icon
                                        icon={ArrowDownThin}
                                        boxClassName="size-6 mr-3.75 ml-auto"
                                        iconClassName={`transition-transform duration-100 ${XpanFaith ? '-rotate-90' : 'rotate-90'}`}
                                    />
                                </button>
                                <div className={`absolute inset-x-0 top-full z-40 overflow-hidden rounded-b-[15px] shadow-lg bg-98-white transition-all duration-300 ${XpanFaith ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    {FaithDropDown}
                                </div>
                            </div>
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Alamat</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Alamat}
                                onChange={(e) => setAlamat(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-norma border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(Alamat, initial.Alamat)}`}
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p>Tanggal Lahir</p><p>:</p>
                            <div className='grid grid-cols-3 gap-2 min-w-0'>
                                {dobField({
                                    label: 'Hari',
                                    value: DOBDAY,
                                    open: XpanDay,
                                    setOpen: setXpanDay,
                                    panel: DayDropDown,
                                })}
                                {dobField({
                                    label: 'Bulan',
                                    value: DOBMONTH ? MONTHS[Number(DOBMONTH) - 1] : '',
                                    open: XpanMonth,
                                    setOpen: setXpanMonth,
                                    panel: MonthDropDown,
                                })}
                                {dobField({
                                    label: 'Tahun',
                                    value: DOBYEAR,
                                    open: XpanYear,
                                    setOpen: setXpanYear,
                                    panel: YearDropDown,
                                })}
                            </div>
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p>Tempat Lahir</p><p>:</p>
                            <input
                                value={POB}
                                onChange={(e) => setPOB(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-norma border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(POB, initial.POB)}`}
                            />
                        </div>
                    </div>
                </div>

                {saveError && (
                    <p className='px-7.5 text-no-red text-sm'>{saveError}</p>
                )}

                <div className='flex w-full gap-30 justify-center mb-8 mt-auto text-[24px] font-medium'>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={onClose}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] text-deep-blue border border-deep-blue w-127.5 h-22.5 bg-transparent'
                    >
                        <p>Batalkan</p>
                    </button>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={SaveStudent}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] text-98-white w-127.5 h-22.5 bg-yes-green'
                    >
                        <p>{saving ? "Menyimpan..." : "Simpan"}</p>
                    </button>
                </div>
            </div>
        </div>
    );
}

function ConfirmDelete({ NIP, onClose, onDeleted }) {
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState(null);

    const handleDelete = async () => {
        if (!NIP) {
            setDeleteError("NIP tidak ditemukan.");
            return;
        }
        try {
            setDeleting(true);
            setDeleteError(null);
            await deleteTeacher(NIP);
            onDeleted?.();
            onClose?.();
        } catch (err) {
            console.error("delete teacher failed:", err);
            const detail = err?.response?.data?.detail;
            if (Array.isArray(detail)) {
                setDeleteError(detail.map(d => `${d.loc?.join('.')}: ${d.msg}`).join('; '));
            } else {
                setDeleteError(typeof detail === "string" ? detail : "Gagal menghapus. Coba lagi.");
            }
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-125 h-100 m-auto z-50 bg-no-red rounded-[15px] items-center'>
                <Icon icon={Warn} iconClassName='w-17.75 h-15.75 mt-20.25' boxClassName='' />
                <p className='mt-15 leading-none text-[20px] text-98-white'>Apakah kamu yakin ingin menghapus?</p>

                {deleteError && (
                    <p className='mt-2 text-98-white text-sm text-center px-6'>{deleteError}</p>
                )}

                <div className='mb-12 mt-auto flex gap-3.75'>
                    <button
                        type="button"
                        disabled={deleting}
                        className='border box-border rounded-[15px] text-98-white border-98-white w-43.5 h-16.25 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                        onClick={onClose}
                    >
                        Batalkan
                    </button>

                    <button
                        type="button"
                        disabled={deleting}
                        className='border box-border rounded-[15px] text-no-red bg-98-white w-43.5 h-16.25 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                        onClick={handleDelete}
                    >
                        {deleting ? "Menghapus..." : "Hapus"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function SiswaList({ data, onClose }) {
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
                            placeholder="Masukan Nama Siswa"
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
    const [CurClassID, setCurClassID] = useState(null);
    const [CurClass, setCurClass] = useState(null);
    
    // const JurusanDropDown = (
    //     <div className='flex flex-col '>
    //         {dropdown?.sex?.map((s) => (
    //             <button
    //                 type="button"
    //                 key={s}
    //                 className="flex flex-col text-left px-8 py-2 hover:bg-ash-grey/20"
    //                 onClick={() => {
    //                     setSex(s);
    //                     setXpanSex(false);
    //                 }}
    //             >
    //                 {s}
    //             </button>
    //         ))}
    //     </div>
    // );

    // const KelasDropDown = (
    //     <div className='flex flex-col '>
    //         {dropdown?.sex?.map((s) => (
    //             <button
    //                 type="button"
    //                 key={s}
    //                 className="flex flex-col text-left px-8 py-2 hover:bg-ash-grey/20"
    //                 onClick={() => {
    //                     setSex(s);
    //                     setXpanSex(false);
    //                 }}
    //             >
    //                 {s}
    //             </button>
    //         ))}
    //     </div>
    // );

    useEffect(() => {
        let cancelled = false;

        async function load() {
            if (!CurClassID) return;
            try {
                const data = await getStudentClass(CurClassID);
                if (cancelled) return;
                setCurClass(data);
            } catch (err) {
                if (cancelled) return;
                const message = err?.message ?? String(err);
                navigate("/Ooops", { state: { message }, replace: true });
            }
        }

        load();
        return () => { cancelled = true; };
    }, [CurClassID, navigate]);

    const ClassList = data.map(c => (
        <button key={c.class_id}
            className='shrink-0 flex w-383.5 h-20 bg-98-white rounded-[15px] hover:cursor-pointer hover:bg-98-white/50'
            onClick={() => {
                setCurClassID(c.class_id);
            }}
        >
            <Icon icon={FileGraph} iconClassName='[&_path]:w-8.5 [&_path]:h-10.5' boxClassName='ml-11.75 mt-3.75 mb-auto size-12.5'></Icon>
            <p className='text-2xl font-light text-lesser-blue mt-5.25 mb-auto h-13.25 ml-9'>{c.class_name}</p>
            
        </button>
    ))

    return (
        <div className="w-383.5 min-h-screen flex flex-col gap-8">
            {!CurClassID && (
                <div>
                    <div className='h-188.5 flex flex-col gap-5 overflow-y-scroll'>
                        {ClassList}
                    </div>
                </div>
            )}
            {CurClass && CurClassID && (<SiswaList data={CurClass} onClose={() => {setCurClassID(null); setCurClass(null)}}/>)}
        </div>
    );
}