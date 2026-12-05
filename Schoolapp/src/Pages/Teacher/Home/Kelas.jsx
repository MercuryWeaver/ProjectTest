import Icon from '../../../Components/icon';
import { useState, useRef, useEffect } from 'react';
import Maglass from '../../../assets/icons/Glass.svg?react';
import House from '../../../assets/icons/House.svg?react';
import Door from '../../../assets/icons/Door.svg?react';
import SinglePerson from '../../../assets/icons/SinglePerson.svg?react';
import placeholderimg from '../../../assets/Images/placeholder.png';
import { Navigate, useNavigate } from "react-router-dom";

export default function KelasMenu({data, loading, error}) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    console.log(data);
    return <Content data={data} />;
}

function Content({data}) {
    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');

    const q = Search.trim().toLocaleLowerCase();
    const filteredStudents = q ? data?.students.filter(s => s.Nama.toLowerCase().includes(q) || s.NIS.toLowerCase().includes(q)) : data?.students;

    const [Studentpfps, setPfps] = useState({});
    useEffect(() => {
        if (!data) return;
        let cancelled = false;
        const urls = [];

        const toBlobUrl = async (url) => {
            if (!url) return null;
            try {
            const res = await fetch(url);
            const blob = await res.blob();
            const objUrl = URL.createObjectURL(blob);
            urls.push(objUrl);
            return objUrl;
            } catch {
            return null;
            }
        };

        (async () => {
            const [homeroomUrl, studentEntries] = await Promise.all([
            toBlobUrl(data.homeroom_teacher?.profile_picture),
            Promise.all(
                data.students.map(async (s) => [s.nis, await toBlobUrl(s.profile_picture)])
            ),
            ]);

            if (cancelled) return;
            setPfps(Object.fromEntries(studentEntries));
        })();

        return () => {
            cancelled = true;
            urls.forEach(URL.revokeObjectURL);
        };
    }, [data]);

    console.log(filteredStudents);
    return(
        <div className="w-383.5 h-full flex flex-col gap-8">
            <div className='grid grid-cols-[1fr_1fr_1fr] gap-x-8.25 h-52.25'>
                <div className='grow h-full bg-linear-to-r from-light-blue to-deep-blue rounded-[15px] flex flex-col'>
                    <p className='text-98-white font-normal text-[20px] mt-5.75 ml-10.5'>Kelas</p>
                    <div className='mt-8.75 w-full flex justify-center gap-5'>
                        <Icon icon={SinglePerson} iconClassName='' boxClassName=''/>
                        <p className='text-98-white font-bold text-[64px] text-center h-14.5 leading-none'>{data.class_name}</p>
                    </div>
                    
                </div>
                <div className='grow h-full bg-linear-to-r from-light-blue to-deep-blue rounded-[15px] flex flex-col'>
                    <p className='text-98-white font-normal text-[20px] mt-5.75 ml-10.5'>Jumlah Siswa</p>
                    <div className='mt-8.75 w-full flex justify-center gap-5'>
                        <Icon icon={House} iconClassName='' boxClassName=''/>
                        <p className='text-98-white font-bold text-[64px] text-center h-14.5 leading-none'>{data.total_student}</p>
                    </div>

                </div>
                <div className='grow h-full bg-linear-to-r from-light-blue to-deep-blue rounded-[15px] flex flex-col'>
                    <p className='text-98-white font-normal text-[20px] mt-5.75 ml-10.5'>Jurusan</p>
                    <div className='mt-8.75 w-full flex justify-center gap-5'>
                        <Icon icon={Door} iconClassName='' boxClassName=''/>
                        <p className='text-98-white font-bold text-[64px] text-center h-14.5 leading-none'>{data.major}</p>
                    </div>
                </div>
            </div>
            <div className='flex flex-col bg-98-white h-140.75 w-full rounded-[15px] pl-25 pr-25 pb-25'>
                <div className='flex bg-98-white rounded-[15px] w-127.5 h-9.25 p-2 border-2 border-pale-blue mt-9.5'>
                    <input ref={inputRef} 
                        onKeyDown={(e) => {if(e.key === 'Enter'){e.preventDefault(); setSearch(Query); inputRef.current?.blur(); setTyping(false)}}}
                        onBlur={() => setTyping(false)} onFocus={() => setTyping(true)}
                        onChange={(e) => {setQuery(e.target.value); if (e.target.value === '') setSearch('');}}
                        placeholder="Masukan Nama Siswa" type="text" 
                        className='focus:outline-none ml-2 w-full h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal'/>
                    {Typing ? null : <Icon icon={Maglass} iconClassName='ml-auto mr-auto' boxClassName=''/>}
                </div>
                <div className="flex p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                    <p className='ml-12'>Profile</p>
                    <p className='ml-32'>Nama Lengkap</p>
                    <p className='ml-135'>NIS</p>
                    <p className='ml-45'>Kelamin</p>
                </div>
                <div className='flex flex-col overflow-x-scroll'>
                    {filteredStudents.map((s, i) => (
                        <div key={i} className='p-4 grid grid-cols-[0.5fr_1.4fr_0.5fr_0.5fr] gap-x-6'>
                            <img src={Studentpfps[s.nis] ?? placeholderimg} className="shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800 object-cover"/>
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