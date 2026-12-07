import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api, { uploadProfilePhoto } from "../../../api/SchoolApi";
import { getCachedPfp, readCachedPfp } from "../../../utils/pfpCache";
import ReportIcon from '../../../assets/icons/report.svg?react';
import ClassIcon from '../../../assets/icons/community.svg?react';
import HatIcon from '../../../assets/icons/hat.svg?react';
import DashboardIcon from '../../../assets/icons/cross-sqr.svg?react';
import Icon from '../../../Components/icon';
import LoadingAlert from "../../../Components/Loading";
import DashboardMenu from './Dashboard';
import NilaiMenu from './Nilai';
import KelasMenu from './Kelas';
import placeholderimg from '../../../assets/Images/placeholder.png';
import { Logout } from '../../../utils/UserAccess';

const MENUS = [
    { key: "Dashboard", Menu: DashboardMenu },
    { key: "Nilai",     Menu: NilaiMenu },
    { key: "Kelas",     Menu: KelasMenu },
];

const STORAGE_KEY = 'user:menu';
const PFP_STORAGE_KEY = 'user:pfpUrl';
const PFP_CACHE_KEY = 'dashboard:me';

const API_BASE =
    (import.meta.env.VITE_API_BASE_URL || "http://100.94.68.28:8000").replace(/\/$/, "");

function toAbsoluteUrl(url) {
    if (!url) return url;
    if (/^(https?:)?\/\//i.test(url) || url.startsWith("data:") || url.startsWith("blob:")) {
        return url;
    }
    return `${API_BASE}/${url.replace(/^\//, "")}`;
}

export async function getTeacherDashboard() {
    const response = await api.get("/teacher/me/dashboard");
    const pfpUrl = response.data.teacher.profile_picture;
    getCachedPfp(PFP_CACHE_KEY, toAbsoluteUrl(pfpUrl)).catch((e) =>
        console.warn("pfp cache failed", e)
    );
    return response.data;
}

export async function getSubjects() {
    const response = await api.get("/teacher/me/subjects");
    return response.data;
}

export async function getHomeroom() {
    const response = await api.get("/teacher/me/homeroom");
    return response.data;
}

// Empty homeroom shape so KelasMenu can render gracefully
const EMPTY_HOMEROOM = {
    class_name: '-',
    total_student: 0,
    major: '-',
    homeroom_teacher: null,
    students: [],
};

export default function SdHome() {
    const navigate = useNavigate();
    const [XpanDrop, setXpanDrop] = useState(false);
    const [CurrentMenu, SetSelected] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return MENUS.some(m => m.key === saved) ? saved : 'Dashboard';
    });
    const [saving, setSaving] = useState(false);
    const [MenuData, setMenuData] = useState(null);
    const [loadedFor, setLoadedFor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pfpUrl, setPfpUrl] = useState(() => {
        const stored = localStorage.getItem(PFP_STORAGE_KEY);
        return stored ? toAbsoluteUrl(stored) : null;
    });
    const [ViewingProfile, setViewingProfile] = useState(false);
    const [profile, setProfile] = useState(null);
    const [PendingPfp, setPendingPfp] = useState(null);
    const [PreviewUrl, setPreviewUrl] = useState(null);
    const fileInputRef = useRef(null);

    const selectMenu = (key) => {
        if (key === CurrentMenu) return;
        SetSelected(key);
        setMenuData(null);
        setLoadedFor(null);
        setLoading(true);
        setError(null);
        localStorage.setItem(STORAGE_KEY, key);
    };

    const ProfileButtons = (
        <div className="flex flex-col">
            <button
                onClick={() => setViewingProfile(true)}
                className="text-coal-black transition-colors duration-200 w-full h-15 hover:cursor-pointer bg-98-white hover:bg-98-white/95"
            >Profile</button>
            <button
                onClick={() => {
                    Logout();
                    navigate("/Login", { replace: true });
                }}
                className="text-98-white transition-colors duration-200 w-full h-15 hover:cursor-pointer bg-no-red hover:bg-no-red/95"
            >Log Out</button>
        </div>
    );

    const { Menu } = MENUS.find(m => m.key === CurrentMenu) ?? MENUS[0];
    const headerPfp =
        (pfpUrl && readCachedPfp(PFP_CACHE_KEY)) ||
        pfpUrl ||
        placeholderimg;
    const dataReady = !loading && !error && loadedFor === CurrentMenu && MenuData != null;

    const handleSave = async () => {
        if (!PendingPfp) {
            setViewingProfile(false);
            return;
        }
        try {
            setSaving(true);
            const result = await uploadProfilePhoto(PendingPfp);
            console.log("upload response:", result);

            let rawUrl =
                result?.profile_pic_url ??
                result?.photo_profile ??
                result?.url ??
                null;

            if (!rawUrl) {
                const fresh = await getTeacherDashboard();
                if (fresh) setProfile(fresh);
                rawUrl = fresh?.profile_pic_url ?? fresh?.photo_profile ?? null;
            }

            if (!rawUrl) throw new Error("Server tidak mengembalikan URL foto baru");

            const absolute = toAbsoluteUrl(rawUrl);

            setPfpUrl(absolute);
            localStorage.setItem(PFP_STORAGE_KEY, absolute);

            getCachedPfp(PFP_CACHE_KEY, absolute).catch(() => {});

            setPendingPfp(null);
            setPreviewUrl(null);
            setViewingProfile(false);
            window.location.reload(false);
        } catch (err) {
            console.error("upload failed:", err);
            const detail = err?.response?.data?.detail;
            alert(typeof detail === "string" ? detail : "Upload gagal. Coba lagi.");
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        let cancelled = false;
        getTeacherDashboard()
            .then(d => { if (!cancelled) setProfile(d); })
            .catch(() => {});
        return () => { cancelled = true; };
    }, []);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            setLoading(true);
            setError(null);
            setMenuData(null);
            try {
                let data;
                if (CurrentMenu === "Dashboard") data = await getTeacherDashboard();
                else if (CurrentMenu === "Nilai") data = await getSubjects();
                else if (CurrentMenu === "Kelas") {
                    try {
                        data = await getHomeroom();
                    } catch (homeroomErr) {
                        // 404 = teacher has no homeroom class. Don't bounce to /Ooops.
                        if (homeroomErr?.response?.status === 404) {
                            data = EMPTY_HOMEROOM;
                        } else {
                            throw homeroomErr;
                        }
                    }
                }

                if (!cancelled) {
                    setMenuData(data);
                    setLoadedFor(CurrentMenu);

                    if (data.teacher.profile_picture) {
                        const abs = toAbsoluteUrl(data.teacher.profile_picture);
                        setPfpUrl(abs);
                        localStorage.setItem(PFP_STORAGE_KEY, abs);
                        getCachedPfp(PFP_CACHE_KEY, abs).catch(() => {});
                    } else if (CurrentMenu === "Dashboard" && data?.photo_profile === null) {
                        setPfpUrl(null);
                        localStorage.removeItem(PFP_STORAGE_KEY);
                    }
                }
            } catch (err) {
                if (cancelled) return;
                const message =
                    err?.response?.data?.detail ??
                    err?.message ??
                    String(err);
                setError({ message });
                navigate("/Ooops", { state: { message }, replace: true });
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        load();
        return () => { cancelled = true; };
    }, [CurrentMenu, navigate]);

    return (
        <div className="h-screen w-screen flex-row flex">
            <div className="h-screen bg-98-white w-80.5 flex-auto flex-col items-center flex gap-7.75 rounded-[15px]">
                <div className='flex-row flex w-58.25 h-21.75 mt-10.25 gap-4 items-end mb-20.75'>
                    <Icon icon={HatIcon} boxClassName='h-16 w-18 shrink-0' iconClassName='h-16 w-18 shrink-0' />
                    <p className='font-bold text-[32px] bg-linear-to-b from-light-blue to-deep-blue bg-clip-text text-transparent'>SMA 1 Konoha</p>
                </div>

                <button data-active={CurrentMenu === "Dashboard"} onClick={() => selectMenu("Dashboard")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={DashboardIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0' />
                    <p className='font-light text-base ml-1.5'>Dashboard</p>
                </button>

                <button data-active={CurrentMenu === "Nilai"} onClick={() => selectMenu("Nilai")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ReportIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0' />
                    <p className='font-light text-base ml-1.5'>Nilai</p>
                </button>

                <button data-active={CurrentMenu === "Kelas"} onClick={() => selectMenu("Kelas")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ClassIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0' />
                    <p className='font-light text-base ml-1.5'>Kelas</p>
                </button>
            </div>

            <div className="h-screen bg-bluish-accent-white w-399.5 flex flex-auto flex-col items-center">
                <div className="flex bg-98-white flex-row shrink-0 mt-15 w-383.5 h-23 rounded-[15px] items-center mb-16">
                    <p className='font-bold text-[28px] text-sickly-blue ml-11.5'>{CurrentMenu}</p>
                    <button
                        onClick={() => setXpanDrop(v => !v)}
                        className="ml-auto mr-15 hover:cursor-pointer"
                    >
                        <img
                            className='rounded-full bg-sickly-blue w-13.75 h-13.75 object-cover'
                            src={headerPfp}
                            alt="Profile"
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = placeholderimg;
                            }}
                        />
                    </button>
                    <div
                        className={`absolute top-35 left-428 w-43.75 z-40 grid transition-[grid-template-rows] duration-150 ease-out ${
                            XpanDrop ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                    >
                        <div className="overflow-hidden rounded-b-[15px] shadow-lg bg-98-white">
                            {ProfileButtons}
                        </div>
                    </div>
                </div>

                {!dataReady ? (
                    loading ? <LoadingAlert /> : error ? <p>Error: {error.message}</p> : null
                ) : (
                    <Menu data={MenuData} loading={false} error={null} />
                )}
            </div>

            {profile && ViewingProfile && (
                <div className="fixed flex inset-0 z-50 h-screen w-screen bg-gray-400/40 backdrop-blur backdrop-opacity-5">
                    <div className="flex flex-col w-300 h-240.25 rounded-[15px] bg-98-white m-auto">
                        <div className="w-full h-22.5 shrink-0 rounded-t-[15px] bg-linear-to-r from-light-blue to-deep-blue">
                            <p className="text-98-white text-[20px] font-medium ml-7.5 mt-7.5">Edit Profil</p>
                        </div>
                        <div className="p-7.5 flex flex-col">
                            <div className="flex">
                                <div className="flex flex-col">
                                    <img
                                        className="w-52.5 h-70 rounded-[15px] object-cover"
                                        src={PreviewUrl ?? headerPfp}
                                        alt=""
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = placeholderimg;
                                        }}
                                    />
                                    <button
                                        type="button"
                                        className="w-52.5 h-13.25 mt-7.5 bg-deep-blue rounded-[15px] hover:cursor-pointer text-98-white font-medium text-[20px]"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        Pilih Foto
                                    </button>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file || file.size === 0) return;
                                            const url = URL.createObjectURL(file);
                                            setPendingPfp(file);
                                            setPreviewUrl(url);
                                        }}
                                    />
                                </div>
                                <div className="h-175 w-192.5 ml-19 grid grid-cols-[0.8fr_0.1fr_2.1fr] gap-y-2.5 text-[20px]">
                                    <div>NIP</div><div>:</div><div>{profile.teacher?.nip ?? 'none'}</div>
                                    <div>Nama</div><div>:</div><div>{profile.teacher?.name ?? 'none'}</div>
                                    <div>Jurusan</div><div>:</div><div>{profile.teacher?.major ?? 'none'}</div>
                                    <div>Kelamin</div><div>:</div><div>{profile.teacher?.sex ?? profile.teacher?.gender ?? 'none'}</div>
                                    <div>Email</div><div>:</div><div>{profile.teacher?.email ?? 'none'}</div>
                                    <div>Nomor Telepon</div><div>:</div><div>{profile.teacher?.phone_number ?? 'none'}</div>
                                    <div>Agama</div><div>:</div><div>{profile.teacher?.faith ?? 'none'}</div>
                                    <div>Alamat</div><div>:</div><div>{profile.teacher?.address ?? 'none'}</div>
                                    <div>Tanggal Lahir</div><div>:</div><div>{profile.teacher?.dob ?? 'none'}</div>
                                    <div>Tempat Lahir</div><div>:</div><div>{profile.teacher?.pob ?? 'none'}</div>
                                </div>
                            </div>
                            <div className="flex gap-15 justify-center mt-auto mb-0">
                                <button
                                    className="hover:cursor-pointer w-127.5 h-22.5 rounded-[15px] bg-no-red text-98-white text-2xl"
                                    onClick={() => {
                                        if (PreviewUrl) URL.revokeObjectURL(PreviewUrl);
                                        setPendingPfp(null);
                                        setPreviewUrl(null);
                                        setViewingProfile(false);
                                    }}
                                >
                                    Batalkan
                                </button>
                                <button
                                    disabled={saving}
                                    className="hover:cursor-pointer disabled:opacity-50 w-127.5 h-22.5 rounded-[15px] bg-yes-green text-98-white text-2xl"
                                    onClick={handleSave}
                                >
                                    {saving ? "Menyimpan..." : "Simpan"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}