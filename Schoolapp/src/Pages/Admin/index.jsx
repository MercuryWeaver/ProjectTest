import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ReportIcon from '../../assets/icons/report.svg?react';
import ClassIcon from '../../assets/icons/community.svg?react';
import HatIcon from '../../assets/icons/hat.svg?react';
import DashboardIcon from '../../assets/icons/cross-sqr.svg?react';
import Calendar from '../../assets/icons/Calendar.svg?react';
import TeachingSimple from '../../assets/icons/teaching_simple.svg?react';
import mapping from '../../assets/icons/branching.svg?react';
import building from '../../assets/icons/building.svg?react';

import Icon from '../../Components/icon';
import api from '../../api/SchoolApi';
import LoadingAlert from "../../Components/Loading";
import placeholderimg from '../../assets/Images/placeholder.png';

import DashboardMenu from './Dashboard';
import GuruListMenu from './GuruList';
import SiswaListMenu from './SiswaList';
import RuanganListMenu from './RuanganList';
import PendaftaranMenu from './Pendaftaran';
import JadwalMenu from './Jadwal';
import MappingMenu from './MappingKelas';

import { Logout } from '../../utils/UserAccess';

export async function getAdminDashboard() {
    const response = await api.get("/admin/me/dashbord");
    return response.data;
}

export async function getStudentNoEnroll() {
    const response = await api.get("/admin/me/student/no_enroll");
    return response.data;
}

export async function getAllTeachers() {
    const response = await api.get("/admin/me/teachers");
    return response.data;
}

export async function getAllStudents() {
    const response = await api.get("/admin/me/teachers");
    return response.data;
}

export async function getDropDowns(){
    const response = await api.get("/admin/me/dropdown");
    return response.data;
}

export async function getClass() {
    const response = await api.get("/admin/me/dropdown");
    return response.data.list_class_id;
}

export async function getAllRuangan() {
    const response = await api.get("/admin/me/rooms");
    return response.data;
}

const MENUS = [
    { key: "Dashboard", Menu: DashboardMenu},
    { key: "Pendaftaran", Menu: PendaftaranMenu},
    { key: "Mapping Kelas", Menu: MappingMenu},
    { key: "Jadwal Kelas", Menu: DashboardMenu},
    { key: "Jadwal Guru", Menu: DashboardMenu},
    { key: "Siswa", Menu: SiswaListMenu},
    { key: "Guru", Menu: GuruListMenu},
    { key: "Ruangan", Menu: RuanganListMenu},
];

const STORAGE_KEY = 'user:menu';

export default function AdminHome() {
    const navigate = useNavigate();
    const [XpanDrop, setXpanDrop] = useState(false);
    const [MenuData, setMenuData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [loadedFor, setLoadedFor] = useState(null);
    const [CurrentMenu, SetSelected] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return MENUS.some(m => m.key === saved) ? saved : 'Dashboard';
    });

    const selectMenu = (key) => {
        if (key === CurrentMenu) return;
        SetSelected(key);
        setMenuData(null);
        setLoadedFor(null);
        setLoading(true);
        setError(null);
        localStorage.setItem(STORAGE_KEY, key);
    };

    const { Menu } = MENUS.find(m => m.key === CurrentMenu) ?? MENUS[0];
    const dataReady = !loading && !error && loadedFor === CurrentMenu && MenuData != null;

    useEffect(() => {
        let cancelled = false;
        async function load() {
            setLoading(true);
            setError(null);
            setMenuData(null);
            try {
                let data;

                if (CurrentMenu === "Dashboard") data = await getAdminDashboard();
                else if (CurrentMenu === "Pendaftaran") data = await getStudentNoEnroll();
                else if (CurrentMenu === "Mapping Kelas") data = await getDropDowns();
                else if (CurrentMenu === "Siswa") data = await getClass();
                else if (CurrentMenu === "Guru") data = await getAllTeachers();
                else if (CurrentMenu === "Ruangan") data = await getAllRuangan();
                if (!cancelled) {
                    setMenuData(data);
                    setLoadedFor(CurrentMenu);
                }
            } catch (err) {
                if (cancelled) return;
                const message = err?.message ?? String(err);
                setError({ message });
                navigate("/Ooops", { state: { message }, replace: true });
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        load();
        return () => { cancelled = true; };
    }, [CurrentMenu, navigate]);

    const ProfileButtons = (
        <div className="flex flex-col">
            <button
                onClick={() => {
                Logout();
                navigate("/Login", { replace: true });
                }}
                className={`text-98-white transition-colors duration-200 w-full h-15 hover:cursor-pointer bg-no-red hover:bg-no-red/95`}
            >Log Out</button>
        </div>
    );

    return (
        <div className="min-h-screen w-full flex-row flex">
            <div className="min-h-screen bg-98-white w-80.5 flex-auto flex-col items-center flex gap-7.75 rounded-[15px]">
                <div className='flex-row flex w-58.25 h-21.75 mt-10.25 gap-4 items-end mb-20.75'>
                    <Icon icon={HatIcon} boxClassName='h-16 w-18 shrink-0' iconClassName='h-16 w-18 shrink-0'/>
                    <p className='font-bold text-[32px] bg-linear-to-b from-light-blue to-deep-blue bg-clip-text text-transparent'>SMA 1 Konoha</p>
                </div>

                <button data-active={CurrentMenu === "Dashboard"} onClick={() => selectMenu("Dashboard")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={DashboardIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Dashboard</p>
                </button>

                <button data-active={CurrentMenu === "Pendaftaran"} onClick={() => selectMenu("Pendaftaran")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ReportIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Pendaftaran</p>
                </button>

                <button data-active={CurrentMenu === "Mapping Kelas"} onClick={() => selectMenu("Mapping Kelas")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={mapping} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Mapping Kelas</p>
                </button>
                
                {/* here */}
                <button data-active={CurrentMenu === "Jadwal Kelas"} onClick={() => selectMenu("Jadwal Kelas")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={Calendar} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Jadwal Kelas</p>
                </button>

                <button data-active={CurrentMenu === "Jadwal Guru"} onClick={() => selectMenu("Jadwal Guru")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={TeachingSimple} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Jadwal Guru</p>
                </button>

                <button data-active={CurrentMenu === "Siswa"} onClick={() => selectMenu("Siswa")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ClassIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Siswa</p>
                </button>

                <button data-active={CurrentMenu === "Guru"} onClick={() => selectMenu("Guru")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ClassIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Guru</p>
                </button>

                <button data-active={CurrentMenu === "Ruangan"} onClick={() => selectMenu("Ruangan")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={building} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Ruangan</p>
                </button>
            </div>

            <div className="h-full bg-bluish-accent-white w-399.5 flex flex-auto flex-col items-center">
                <div className="flex bg-98-white flex-row shrink-0 mt-15 w-383.5 h-23 rounded-[15px] items-center mb-16">
                    <p className='font-bold text-[28px] text-sickly-blue ml-11.5'>{CurrentMenu}</p>
                    <button
                        onClick={() => setXpanDrop(v => !v)}
                        className="ml-auto mr-15 hover:cursor-pointer"
                    >
                        <img
                            className='rounded-full bg-sickly-blue w-13.75 h-13.75 object-cover'
                            src={placeholderimg}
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
        </div>
    );
}
