import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/SchoolApi";
import { getCachedPfp, readCachedPfp } from "../../../utils/pfpCache";
import ReportIcon from '../../../assets/icons/report.svg?react';
import ClassIcon from '../../../assets/icons/community.svg?react';
import HatIcon from '../../../assets/icons/hat.svg?react';
import DashboardIcon from '../../../assets/icons/cross-sqr.svg?react';
import Icon from '../../../Components/icon';
import LoadingAlert from "../../../Components/Loading";
import DashboardMenu from './Dashboard';
import NilaiMenu from './ReportView';
import KelasMenu from './Classoverview';
import placeholderimg from '../../../assets/Images/placeholder.png';

const MENUS = [
    { key: "Dashboard", Menu: DashboardMenu },
    { key: "Rapot",     Menu: NilaiMenu },
    { key: "Kelas",     Menu: KelasMenu },
];

const STORAGE_KEY = 'sdhome:menu';
const PFP_STORAGE_KEY = 'sdhome:pfpUrl';

export async function getStudentDashboard() {
    const response = await api.get("/student/me/dashboard");
    const pfpUrl = response.data.photo_profile;
    getCachedPfp(`dashboard:${pfpUrl}`, pfpUrl).catch((e) =>
        console.warn("pfp cache failed", e)
    );
    return response.data;
}

export async function getStudentClass() {
    const response = await api.get("/student/me/class");
    return response.data;
}

export default function SdHome() {
    const navigate = useNavigate();

    const [CurrentMenu, SetSelected] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return MENUS.some(m => m.key === saved) ? saved : 'Dashboard';
    });

    const [MenuData, setMenuData] = useState(null);
    const [loadedFor, setLoadedFor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pfpUrl, setPfpUrl] = useState(() => localStorage.getItem(PFP_STORAGE_KEY) || null);

    const selectMenu = (key) => {
        if (key === CurrentMenu) return;
        SetSelected(key);
        setMenuData(null);
        setLoadedFor(null);
        setLoading(true);
        setError(null);
        localStorage.setItem(STORAGE_KEY, key);
    };

    useEffect(() => {
        let cancelled = false;
        async function load() {
            setLoading(true);
            setError(null);
            try {
                let data;
                if (CurrentMenu === "Dashboard") data = await getStudentDashboard();
                else if (CurrentMenu === "Rapot") data = await getStudentDashboard();
                else if (CurrentMenu === "Kelas") data = await getStudentClass();
                if (!cancelled) {
                    setMenuData(data);
                    setLoadedFor(CurrentMenu);

                    if (data?.photo_profile) {
                        setPfpUrl(data.photo_profile);
                        localStorage.setItem(PFP_STORAGE_KEY, data.photo_profile);
                    } else if (CurrentMenu === "Dashboard" && data?.photo_profile === null) {
                        setPfpUrl(null);
                        localStorage.removeItem(PFP_STORAGE_KEY);
                    }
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

    const { Menu } = MENUS.find(m => m.key === CurrentMenu) ?? MENUS[0];
    const headerPfp = (pfpUrl && readCachedPfp(`dashboard:${pfpUrl}`)) ?? pfpUrl ?? placeholderimg;

    const dataReady = !loading && !error && loadedFor === CurrentMenu && MenuData != null;

    return (
        <div className="h-screen w-screen flex-row flex">
            <div className="h-screen bg-98-white w-80.5 flex-auto flex-col items-center flex gap-7.75 rounded-[15px]">
                <div className='flex-row flex w-58.25 h-21.75 mt-10.25 gap-4 items-end mb-20.75'>
                    <Icon icon={HatIcon} boxClassName='h-16 w-18 shrink-0' iconClassName='h-16 w-18 shrink-0'/>
                    <p className='font-bold text-[32px] bg-linear-to-b from-light-blue to-deep-blue bg-clip-text text-transparent'>SMA 1 Konoha</p>
                </div>

                <button data-active={CurrentMenu === "Dashboard"} onClick={() => selectMenu("Dashboard")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={DashboardIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Dashboard</p>
                </button>

                <button data-active={CurrentMenu === "Rapot"} onClick={() => selectMenu("Rapot")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ReportIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Rapot</p>
                </button>

                <button data-active={CurrentMenu === "Kelas"} onClick={() => selectMenu("Kelas")} className='group transition-colors duration-100 hover:cursor-pointer data-[active=true]:cursor-default flex-row flex w-63.75 h-15.25 bg-transparent text-coal-black data-[active=true]:bg-deep-blue data-[active=true]:text-98-white rounded-[15px] items-center'>
                    <Icon icon={ClassIcon} boxClassName='ml-10.25 h-7.5 w-7.5 shrink-0' iconClassName='transition-[fill] duration-100 [&_path]:fill-coal-black group-data-[active=true]:[&_path]:fill-98-white h-[22.5] w-[22.5] shrink-0'/>
                    <p className='font-light text-base ml-1.5'>Kelas</p>
                </button>
            </div>

            <div className="h-screen bg-bluish-accent-white w-399.5 flex flex-auto flex-col items-center">
                <div className="flex bg-98-white flex-row shrink-0 mt-15 w-383.5 h-23 rounded-[15px] items-center mb-16">
                    <p className='font-bold text-[28px] text-sickly-blue ml-11.5'>{CurrentMenu}</p>
                    <img className='rounded-full bg-sickly-blue w-13.75 h-13.75 ml-auto mr-15' src={headerPfp} alt="Profile" />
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