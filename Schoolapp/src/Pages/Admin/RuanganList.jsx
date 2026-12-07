import Icon from '../../Components/icon';
import { useState, useRef, useEffect, useMemo } from 'react';
import FolderWriteIcon from '../../assets/icons/GraphFile.svg?react';
import EditIcon from '../../assets/icons/Edit.svg?react';
import Maglass from '../../assets/icons/Glass.svg?react';
import api, { updateRoom, deleteRoom, addRoom } from "../../api/SchoolApi";
import { Navigate, useNavigate } from "react-router-dom";
import placeholderimg from '../../assets/Images/placeholder.png';
import ArrowDownThin from '../../assets/icons/ArrowDownThin.svg?react';
import Warn from '../../assets/icons/Warn.svg?react';
import Checkmark from '../../assets/icons/Checkmark.svg?react';
import Trash from '../../assets/icons/trash.svg?react';

export async function getDropDowns() {
    const response = await api.get("/admin/me/dropdown");
    return response.data;
}

export default function RoomListMenu({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    // console.log(data);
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

function AddMenu({ onClose, onSaved }) {
    const navigate = useNavigate();
    const [dropdown, setDropdown] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);
    const [XpanRoomType, setXpanRoomType] = useState(false);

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

    const [RoomName, setRoomName] = useState('');
    const [Type, setType] = useState('');
    const [Capacity, setCapacity] = useState('');
    const [Floor, setFloor] = useState('');
    const [Building, setBuilding] = useState('');

    const SaveRoom = async () => {
        const UpdateData = {
            room_name: RoomName,
            room_type_id: Type,
            capacity: Capacity,
            building: Building,
            floor: Floor,
        };

        try {
            setSaving(true);
            setSaveError(null);
            await addRoom(UpdateData);
            onSaved?.();
            onClose?.();
        } catch (err) {
            console.error("teacher add failed:", err);
            const detail = err?.response?.data?.detail;
            if (Array.isArray(detail)) {
                console.error("validation errors:", detail);
                setSaveError(detail.map(d => `${d.loc?.join('.')}: ${d.msg}`).join('; '));
            } else {
                setSaveError(typeof detail === "string" ? detail : "Gagal menambah guru. Coba lagi.");
            }
        } finally {
            setSaving(false);
        }
    };

    const RoomTypeDropdown = (
        <div className='flex flex-col'>
            {dropdown?.room_type?.map((rt) => (
                <button
                    type="button"
                    key={rt.id}
                    className="flex flex-col text-left px-8 py-2 hover:bg-ash-grey/20"
                    onClick={() => { setType(rt.id); setXpanRoomType(false); }}
                >
                    {rt.name}
                </button>
            ))}
        </div>
    );

    return (
        <div className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-215 h-157.5 m-auto z-50 bg-98-white rounded-[15px] overflow-hidden'>
                <div className='flex rounded-t-[15px] w-full h-22.5 bg-linear-to-r from-light-blue to-deep-blue'>
                    <p className='ml-8.5 mt-7.5 text-98-white text-[20px]'>
                        Mendata Ruang Baru
                    </p>
                </div>

                <div className='flex gap-12.5'>
                    <div className='mt-7.5 ml-15.25 flex flex-col w-194.5 h-86.25 gap-2.5 text-[20px]'>
                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Nama</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={RoomName}
                                onChange={(e) => setRoomName(e.target.value)}
                                className='pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25'
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Tipe</p><p className='flex h-full items-center'>:</p>
                            <div className={`relative min-w-0 ${XpanRoomType ? 'z-30' : 'z-10'}`}>
                                <button
                                    type="button"
                                    onClick={() => setXpanRoomType(v => !v)}
                                    className={`relative z-50 flex h-15 w-full min-w-0 overflow-hidden bg-98-white hover:cursor-pointer items-center border-2 box-border border-ash-grey/25 transition-[border-radius] duration-300 ${
                                        XpanRoomType ? 'rounded-t-[15px] rounded-b-none border-b-0' : 'rounded-[15px]'
                                    }`}
                                >
                                    <p className='ml-8 mr-2 text-[20px] truncate min-w-0 flex-1 text-left'>    {dropdown?.room_type?.find(rt => rt.id === Type)?.name ?? ''}</p>
                                    <Icon
                                        icon={ArrowDownThin}
                                        boxClassName="size-6 mr-3.75 shrink-0"
                                        iconClassName={`transition-transform duration-100 ${XpanRoomType ? '-rotate-90' : 'rotate-90'}`}
                                    />
                                </button>
                                <div className={`absolute inset-x-0 top-full z-40 overflow-hidden rounded-b-[15px] shadow-lg bg-98-white transition-all duration-300 ${XpanRoomType ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    {RoomTypeDropdown}
                                </div>
                            </div>
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Kapasitas</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Capacity}
                                onChange={(e) => setCapacity(e.target.value)}
                                className='pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25'
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Gedung</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Building}
                                onChange={(e) => setBuilding(e.target.value)}
                                className='pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25'
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Lantai</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Floor}
                                onChange={(e) => setFloor(e.target.value)}
                                className='pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25'
                            />
                        </div>
                    </div>
                </div>

                {saveError && (
                    <p className='px-7.5 text-no-red text-sm'>{saveError}</p>
                )}

                <div className='flex w-full gap-30 justify-center mb-7.5 mt-auto text-[24px] font-medium'>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={onClose}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] text-deep-blue border border-deep-blue w-85 h-22.5 bg-transparent'
                    >
                        <p>Batalkan</p>
                    </button>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={SaveRoom}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] text-98-white w-85 h-22.5 bg-yes-green'
                    >
                        <p>{saving ? "Menyimpan..." : "Simpan"}</p>
                    </button>
                </div>
            </div>
        </div>
    );
}

function EditMenu({ Room, onClose, onSaved }) {
    const navigate = useNavigate();
    const [dropdown, setDropdown] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);
    const [XpanRoomType, setXpanRoomType] = useState(false);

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
        room_name: String(Room?.room_name ?? ''),
        room_type_id: Room?.room_type_id,
        capacity: String(Room?.capacity ?? ''),
        building: String(Room?.building ?? ''),
        floor: String(Room?.floor ?? ''),
    };

    const [RoomName, setRoomName] = useState(initial.room_name);
    const [Type, setType] = useState(initial.room_type_id);
    const [Capacity, setCapacity] = useState(initial.capacity);
    const [Floor, setFloor] = useState(initial.floor);
    const [Building, setBuilding] = useState(initial.building);

    const dirtyClass = (value, original) => value === original ? 'text-coal-black' : 'text-ash-grey';

    const SaveRoom = async () => {
        const UpdateData = {
            room_name: RoomName,
            room_type_id: Type,
            capacity: Capacity,
            building: Building,
            floor: Floor,
        };

        try {
            setSaving(true);
            setSaveError(null);
            await updateRoom(UpdateData);
            onSaved?.();
            onClose?.();
        } catch (err) {
            console.error("teacher add failed:", err);
            const detail = err?.response?.data?.detail;
            if (Array.isArray(detail)) {
                console.error("validation errors:", detail);
                setSaveError(detail.map(d => `${d.loc?.join('.')}: ${d.msg}`).join('; '));
            } else {
                setSaveError(typeof detail === "string" ? detail : "Gagal menambah guru. Coba lagi.");
            }
        } finally {
            setSaving(false);
        }
    };

    const RoomTypeDropdown = (
        <div className='flex flex-col'>
            {dropdown?.room_type?.map((rt) => (
                <button
                    type="button"
                    key={rt.id}
                    className="flex flex-col text-left px-8 py-2 hover:bg-ash-grey/20"
                    onClick={() => { setType(rt.id); setXpanRoomType(false); }}
                >
                    {rt.name}
                </button>
            ))}
        </div>
    );

    return (
        <div className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-215 h-157.5 m-auto z-50 bg-98-white rounded-[15px] overflow-hidden'>
                <div className='flex rounded-t-[15px] w-full h-22.5 bg-linear-to-r from-light-blue to-deep-blue'>
                    <p className='ml-8.5 mt-7.5 text-98-white text-[20px]'>
                        Mendata Ruang Baru
                    </p>
                </div>

                <div className='flex gap-12.5'>
                    <div className='mt-7.5 ml-15.25 flex flex-col w-194.5 h-86.25 gap-2.5 text-[20px]'>
                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Nama</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={RoomName}
                                onChange={(e) => setRoomName(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(RoomName, initial.room_name)}`}
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Tipe</p><p className='flex h-full items-center'>:</p>
                            <div className={`relative min-w-0 ${XpanRoomType ? 'z-30' : 'z-10'}`}>
                                <button
                                    type="button"
                                    onClick={() => setXpanRoomType(v => !v)}
                                    className={`relative z-50 flex h-15 w-full min-w-0 overflow-hidden bg-98-white hover:cursor-pointer items-center border-2 box-border border-ash-grey/25 transition-[border-radius] duration-300 ${
                                        XpanRoomType ? 'rounded-t-[15px] rounded-b-none border-b-0' : 'rounded-[15px]'
                                    }`}
                                >
                                    <p className={`ml-5 mr-2 text-[20px] truncate min-w-0 flex-1 text-left ${dirtyClass(Type, initial.room_type_id)}`}>{dropdown?.room_type?.find(rt => rt.id === Type)?.name ?? ''}</p>
                                    <Icon
                                        icon={ArrowDownThin}
                                        boxClassName="size-6 mr-3.75 shrink-0"
                                        iconClassName={`transition-transform duration-100 ${XpanRoomType ? '-rotate-90' : 'rotate-90'}`}
                                    />
                                </button>
                                <div className={`absolute inset-x-0 top-full z-40 overflow-hidden rounded-b-[15px] shadow-lg bg-98-white transition-all duration-300 ${XpanRoomType ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    {RoomTypeDropdown}
                                </div>
                            </div>
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Kapasitas</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Capacity}
                                onChange={(e) => setCapacity(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(Capacity, initial.capacity)}`}
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Gedung</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Building}
                                onChange={(e) => setBuilding(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(Building, initial.building)}`}
                            />
                        </div>

                        <div className='h-15.25 grid grid-cols-[0.75fr_0.1fr_2.15fr]'>
                            <p className='flex h-full items-center'>Lantai</p><p className='flex h-full items-center'>:</p>
                            <input
                                value={Floor}
                                onChange={(e) => setFloor(e.target.value)}
                                className={`pl-5 h-full w-full focus:outline-none text-[20px] font-normal border-2 rounded-[15px] box-border border-ash-grey/25 ${dirtyClass(Floor, initial.floor)}`}
                            />
                        </div>
                    </div>
                </div>

                {saveError && (
                    <p className='px-7.5 text-no-red text-sm'>{saveError}</p>
                )}

                <div className='flex w-full gap-30 justify-center mb-7.5 mt-auto text-[24px] font-medium'>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={onClose}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] text-deep-blue border border-deep-blue w-85 h-22.5 bg-transparent'
                    >
                        <p>Batalkan</p>
                    </button>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={SaveRoom}
                        className='hover:cursor-pointer disabled:opacity-50 rounded-[15px] text-98-white w-85 h-22.5 bg-yes-green'
                    >
                        <p>{saving ? "Menyimpan..." : "Simpan"}</p>
                    </button>
                </div>
            </div>
        </div>
    );
}

function ConfirmDelete({ ID, onClose, onDeleted }) {
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState(null);

    const handleDelete = async () => {
        if (!ID) {
            setDeleteError("ID tidak ditemukan.");
            return;
        }
        try {
            setDeleting(true);
            setDeleteError(null);
            await deleteRoom(ID);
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

function Content({ data }) {
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');
    const [EditingId, setEditingId] = useState(null);
    const [Editing, setEditing] = useState(false);
    const [SelectedForDeletion, setSelectedForDeletion] = useState(null);
    const [Adding, setAdding] = useState(null);
    const [Toast, setToast] = useState(null);

    const Rooms = data.map(r => r);
    const q = Search.trim().toLowerCase();
    const filteredRooms = q ? Rooms.filter(r => (r.room_name || '').toLowerCase().includes(q) || String(r.room_id ?? '').includes(q)) : Rooms;

    const showToast = (msg) => setToast(msg);

    return (
        <div className="w-383.5 min-h-screen flex flex-col gap-8 grow">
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
                            placeholder="Masukan Nama Ruangan"
                            type="text" 
                            className='focus:outline-none ml-2 w-full h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal'
                        />
                        {Typing ? null : <Icon icon={Maglass} iconClassName='ml-auto mr-auto' boxClassName='' />}
                    </div>

                    <button
                        className='mt-9.5 w-39 h-9.25 ml-auto mr-0 rounded-[15px] bg-deep-purple-blue text-98-white font-light hover:cursor-pointer'
                        onClick={() => { setAdding(true); }}
                    >
                        <p>Tambah Ruangan</p>
                    </button>
                </div>

                <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr_0.8fr] gap-x-6 p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                    <p className='text-left'>Nama</p>
                    <p>Tipe</p>
                    <p>Kapasitas</p>
                    <p>Gedung</p>
                    <p>Lantai</p>
                    <p>Edit</p>
                </div>

                <div className='flex flex-col overflow-y-auto'>
                    {filteredRooms.map((r, i) => (
                        <div key={r.room_id ?? i} className='p-4 grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr_0.8fr] gap-x-6 items-center'>
                            <p className='text-left'>{r.room_name}</p>
                            <p className='text-center'>{r.room_type}</p>
                            <p className='text-center'>{r.capacity}</p>
                            <p className='text-center'>{r.building}</p>
                            <p className='text-center'>{r.floor}</p>
                            <div className='flex gap-5'>
                                <button className='rounded-[15px] w-18 h-17 bg-yes-green hover:cursor-pointer justify-center items-center'
                                    onClick={() => {
                                        setEditingId(r.room_id);
                                        setEditing(true);
                                    }}
                                >
                                    <Icon boxClassName='size-10' iconClassName='size-6.75' icon={EditIcon} />
                                </button>   
                                <button className='rounded-[15px] w-18 h-17 bg-no-red hover:cursor-pointer justify-center items-center'
                                    onClick={() => {
                                        setSelectedForDeletion(r.room_id);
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
                    Room={Rooms.find(r => r.room_id === EditingId)}
                    onSaved={() => showToast("Berhasil memperbarui Ruangan")}
                />
            )}

            {Adding && (
                <AddMenu
                    onClose={() => setAdding(null)}
                    onSaved={() => showToast("Berhasil menambah Ruangan")}
                />
            )}

            {SelectedForDeletion && (
                <ConfirmDelete
                    ID={SelectedForDeletion}
                    onClose={() => setSelectedForDeletion(null)}
                    onDeleted={() => showToast("Berhasil menghapus Ruangan")}
                />
            )}

            {Toast && (
                <SuccessToast msg={Toast} onDone={() => {setToast(null); window.location.reload(false);}} />
            )}
        </div>
    );
}