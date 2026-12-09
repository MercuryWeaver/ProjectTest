import Icon from '../../../Components/icon';
import { useState, useRef, useEffect, useMemo } from 'react';
import Maglass from '../../../assets/icons/Glass.svg?react';
import SinglePerson from '../../../assets/icons/SinglePerson.svg?react';
import TwoPeople from '../../../assets/icons/2People.svg?react';
import StackedBooks from '../../../assets/icons/StackedBooks.svg?react';
import { Navigate } from "react-router-dom";
import placeholderimg from '../../../assets/Images/placeholder.png';
import { readCachedPfp, downloadAllPfps } from '../../../utils/pfpCache';

function usePfps(urls) {
    const [pfpMap, setPfpMap] = useState({});

    const uniqueUrls = useMemo(
        () => Array.from(new Set(urls.filter(Boolean))),
        [urls]
    );

    useEffect(() => {
        if (uniqueUrls.length === 0) { setPfpMap({}); return; }

        const immediate = {};
        const missing = [];
        for (const url of uniqueUrls) {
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
    }, [uniqueUrls]);

    return pfpMap;
}

export default function KelasOverviewMenu({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;

    return <Content data={data} />;
}

function Content({ data }) {
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');

    const Students = data["students"];

    // Collect every PP URL (homeroom teacher + all students) and resolve from cache
    const allUrls = useMemo(
        () => [
            data.homeroom_teacher?.profile_picture,
            ...(Students ?? []).map(s => s.profile_picture),
        ],
        [data]
    );
    const Pfps = usePfps(allUrls);

    const HomeroomPFP = Pfps[data.homeroom_teacher?.profile_picture] ?? null;

    const q = Search.trim().toLowerCase();
    const filteredStudents = q
        ? Students.filter(s => (s.name ?? '').toLowerCase().includes(q) || String(s.nis ?? '').includes(q))
        : Students;

    return (
        <div className="w-383.5 h-full flex flex-col gap-8">
            <div className='flex gap-9.5 h-52.25'>
                <div className='w-187.25 h-full bg-98-white rounded-[15px] flex p-6'>
                    <img src={HomeroomPFP ?? placeholderimg} className='shrink-0 ml-3.5 w-30.5 h-40 rounded-[15px] bg-red-800 object-cover' />
                    <div className='ml-10.25'>
                        <p className='mt-2 text-coal-black font-medium text-[20px]'>Wali Kelas</p>
                        <div className='w-full grid grid-cols-[0.3fr_0.05fr_1fr] gap-y-2'>
                            <p>Nama</p><p>:</p><p>{data["homeroom_teacher"]["name"]}</p>
                            <p>NIP</p><p>:</p><p>{data["homeroom_teacher"]["nip"]}</p>
                            <p>No.Telp</p><p>:</p><p>{data["homeroom_teacher"]["phone_number"]}</p>
                        </div>
                    </div>
                </div>
                <div className='w-55.75 h-full bg-linear-to-r from-light-blue to-deep-blue rounded-[15px] flex flex-col'>
                    <p className='text-98-white font-normal text-[20px] mt-5.75 ml-10.5'>Kelas</p>
                    <div className='mt-8.75 w-full flex justify-center gap-3'>
                        <Icon icon={SinglePerson} iconClassName='' boxClassName='' />
                        <p className='text-98-white font-bold text-[30px] text-center mt-2.5 leading-none'>{data["class_name"]}</p>
                    </div>
                </div>
                <div className='w-55.75 h-full bg-linear-to-r from-light-blue to-deep-blue rounded-[15px] flex flex-col'>
                    <p className='text-98-white font-normal text-[20px] mt-5.75 ml-10.5'>Jumlah Siswa</p>
                    <div className='mt-8.75 w-full flex justify-center gap-5'>
                        <Icon icon={TwoPeople} iconClassName='' boxClassName='' />
                        <p className='text-98-white font-bold text-[64px] text-center h-14.5 leading-none'>{data["total_student"]}</p>
                    </div>
                </div>
                <div className='w-55.75 h-full bg-linear-to-r from-light-blue to-deep-blue rounded-[15px] flex flex-col'>
                    <p className='text-98-white font-normal text-[20px] mt-5.75 ml-10.5'>Jurusan</p>
                    <div className='mt-8.75 w-full flex justify-center gap-5'>
                        <Icon icon={StackedBooks} iconClassName='' boxClassName='' />
                        <p className='text-98-white font-bold text-[48px] text-center h-14.5 leading-none'>{data["major"]}</p>
                    </div>
                </div>
            </div>
            <div className='flex flex-col bg-98-white h-140.75 w-full rounded-[15px] pl-25 pr-25 pb-25'>
                <div className='flex bg-98-white rounded-[15px] w-127.5 h-9.25 p-2 border-2 border-pale-blue mt-9.5'>
                    <input ref={inputRef}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); setSearch(Query); inputRef.current?.blur(); setTyping(false) } }}
                        onBlur={() => setTyping(false)} onFocus={() => setTyping(true)}
                        onChange={(e) => { setQuery(e.target.value); if (e.target.value === '') setSearch(''); }}
                        placeholder="Masukan Nama Siswa" type="text"
                        className='focus:outline-none ml-2 w-full h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal' />
                    {Typing ? null : <Icon icon={Maglass} iconClassName='ml-auto mr-auto' boxClassName='' />}
                </div>
                <div className="flex p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                    <p className='ml-12'>Profile</p>
                    <p className='ml-32'>Nama Lengkap</p>
                    <p className='ml-135'>NIS</p>
                    <p className='ml-45'>Kelamin</p>
                </div>
                <div className='flex flex-col overflow-y-scroll'>
                    {filteredStudents.map((s, i) => (
                        <div key={i} className='p-4 grid grid-cols-[0.5fr_1.4fr_0.5fr_0.5fr] gap-x-6'>
                            <img src={Pfps[s.profile_picture] ?? placeholderimg} className="shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800 object-cover" />
                            <p>{s.name}</p>
                            <p>{s.nis}</p>
                            <p>{s.sex}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}