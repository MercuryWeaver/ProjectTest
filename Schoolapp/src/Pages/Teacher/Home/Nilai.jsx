import Icon from '../../../Components/icon';
import { useState, useRef} from 'react';
import FolderWriteIcon from '../../../assets/icons/GraphFile.svg?react';
import Maglass from '../../../assets/icons/Glass.svg?react';

export default function ReportMenu() {
    const [SelectedSubject, setSelectedSubject] = useState(null);
    const [ClassMenu, setClassMenu] = useState(null);

    const [Typing, setTyping] = useState(false);
    const inputRef = useRef(null);
    const [Query, setQuery] = useState('');
    const [Search, setSearch] = useState('');

    const Students = [
        {Subject: 'Matematika Tingkat Lanjut', Semester: '1', NIS: '101', Nama: 'Cass ivanus valencine coppernicus kadek ade artha nugroho budiman sutomo', PP: null, UTS: 100, UAS: 100, Tugas: 100},
        {Subject: 'Matematika Tingkat Lanjut', Semester: '1', NIS: '102', Nama: 'Daud ivanus valencine coppernicus kadek ade artha nugroho budiman sutomo', PP: null, UTS: 90, UAS: 82, Tugas: 100},
        {Subject: 'Matematika Tingkat Lanjut', Semester: '1', NIS: '103', Nama: 'Paud ivanus valencine coppernicus kadek ade artha nugroho budiman sutomo', PP: null, UTS: 90, UAS: 82, Tugas: 100},
        {Subject: 'Matematika Tingkat Lanjut', Semester: '1', NIS: '104', Nama: 'Raud ivanus valencine coppernicus kadek ade artha nugroho budiman sutomo', PP: null, UTS: 90, UAS: 82, Tugas: 100},
    ]

    const q = Search.trim().toLocaleLowerCase();
    const filteredStudents = q ? Students.filter(s => s.Nama.toLowerCase().includes(q) || s.NIS.toLowerCase().includes(q)) : Students;

    const Path = ClassMenu
        ? `/${SelectedSubject}/${ClassMenu}`
        : SelectedSubject
        ? `/${SelectedSubject}`
        : '/';

    const TaughtSubjects = [
        { Nama: 'Matematika Tingkat Lanjut', Semester: '1', Kelas: [
            { ID: '1', Nama: 'XIIA' },
            { ID: '2', Nama: 'XIIB' },
        ]},
        { Nama: 'Matematika Umum', Semester: '1', Kelas: [
            { ID: '1', Nama: 'XIIA' },
            { ID: '2', Nama: 'XIIB' },
        ]},
        { Nama: 'Matematika Tingkat Lanjut', Semester: '2', Kelas: [
            { ID: '1', Nama: 'XIIA' },
            { ID: '2', Nama: 'XIIB' },
        ]},
        { Nama: 'Matematika Umum', Semester: '2', Kelas: [
            { ID: '1', Nama: 'XIIA' },
            { ID: '2', Nama: 'XIIB' },
        ]},
    ];

    const SubjectList = TaughtSubjects.map((s) => (
        <button
            key={`${s.Nama}-${s.Semester}`}
            className="shrink-0 h-20 w-full flex bg-98-white rounded-[15px] items-center hover:bg-90-white"
            onClick={() => {
                setSelectedSubject(s.Nama);
                setClassMenu(null);          // reset when switching subjects
            }}
        >
            <Icon icon={FolderWriteIcon} boxClassName="size-12.5" iconClassName="size-12.75 ml-11.75" />
            <p className="font-light text-2xl text-lesser-blue ml-21.75">{s.Nama}</p>
        </button>
    ));

    const selected = TaughtSubjects.find((s) => s.Nama === SelectedSubject);
    const ClassList = selected ? selected.Kelas.map((c) => (
        <button
            key={c.ID}
            className="shrink-0 h-20 w-full flex bg-98-white rounded-[15px] items-center hover:bg-90-white"
            onClick={() => setClassMenu(c.Nama)}
        >
            <Icon icon={FolderWriteIcon} boxClassName="size-12.5" iconClassName="size-12.75 ml-11.75" />
            <p className="font-light text-2xl text-lesser-blue ml-21.75">{c.Nama}</p>
        </button>
    )) : null;

    const EditMenu = (
        <div   className="flex fixed inset-0 z-50 bg-ash-grey/30">
            <div className='flex flex-col w-150.25 h-128 m-auto z-50 bg-98-white rounded-[15px]'>
                <div className='flex rounded-t-[15px] h-22.5 bg-linear-to-r from-98-white to-deep-blue'>
                    <p className='ml-8.5 mt-7.5 text-coal-black text-[20px]'>Editing Nama</p>
                </div>

                <div className='grid grid-cols-[0.4fr_0.1fr_2.5fr] gap-y-5 gap-x-5 text-[20px] text-coal-black p-7.5'>
                    <p className=''>Tugas</p><p>:</p><div className='rounded-[15px] border border-pale-blue pl-5 pr-5'><input className='h-full w-full focus:outline-none text-[20px] text-coal-black font-normal'></input></div>
                    <p>UTS</p><p>:</p><div className='flex items-start rounded-[15px] border border-pale-blue pl-5 pr-5'><input className='h-full w-full focus:outline-none text-[20px] text-coal-black font-normal'></input></div>
                    <p>UAS</p><p>:</p><div className='flex items-start rounded-[15px] border border-pale-blue pl-5 pr-5'><input className='h-full w-full focus:outline-none text-[20px] text-coal-black font-normal'></input></div>
                    <p>Note</p><p>:</p><div className='flex items-start rounded-[15px] border border-pale-blue pl-5 pr-5 h-23'>
                            <textarea
                                className="h-full w-full resize-none bg-transparent pt-2 focus:outline-none text-[20px] text-coal-black font-normal leading-tight"
                                rows={1}/>
                        </div>
                </div>
                <div className='flex w-full gap-30 justify-center mb-8 mt-auto text-white text-[20px] font-medium'>
                    <button className='hover:cursor-pointer rounded-[15px] w-45 h-15 bg-no-red'><p>Batal</p></button>
                    <button className='hover:cursor-pointer rounded-[15px] w-45 h-15 bg-yes-green'><p>Simpan</p></button>
                </div>
            </div>
        </div>
    )

    const ReportMenu = (
        <div className='flex flex-col bg-98-white h-187 w-full rounded-[15px] pl-25 pr-25 pb-25'>
            <div className='flex'>
                <div className='flex bg-98-white rounded-[15px] w-127.5 h-9.25 p-2 border-2 border-pale-blue mt-9.5'>
                    <input ref={inputRef} 
                        onKeyDown={(e) => {if(e.key === 'Enter'){e.preventDefault(); setSearch(Query); inputRef.current?.blur(); setTyping(false)}}}
                        onBlur={() => setTyping(false)} onFocus={() => setTyping(true)}
                        onChange={(e) => {setQuery(e.target.value); if (e.target.value === '') setSearch('');}}
                        placeholder="Masukan Nama Siswa" type="text" 
                        className='focus:outline-none ml-2 w-full h-full text-[20px] [&_placeholder]:font-light [&_placeholder]:text-ash-grey text-coal-black font-normal'/>
                    {Typing ? null : <Icon icon={Maglass} iconClassName='ml-auto mr-auto' boxClassName=''/>}
                </div>
                <button className='w-26.25 h-9.25'><p>Kembali</p></button>
                <button className='w-26.25 h-9.25'><p>Simpan</p></button>
            </div>

            <div className="flex p-4 shrink-0 mt-6.25 w-full h-13 rounded-[15px] bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% text-98-white text-[20px] items-center text-center">
                <p className='ml-12'>Profile</p>
                <p className='ml-32'>Nama Lengkap</p>
                <p className='ml-135'>NIS</p>
                <p className='ml-45'>Kelamin</p>
            </div>

            <div className='flex flex-col overflow-x-scroll'>
                {filteredStudents.map((s, i) => (
                    <div key={i} className='p-4 grid grid-cols-[1fr_3.4fr_1fr_0.2fr_0.2fr_0.2fr_1fr] gap-x-6'>
                        <img className='shrink-0 ml-8 w-22.5 h-27.75 rounded-[15px] bg-red-800'/>
                        <p className=''>{s.Nama}</p>
                        <p>{s.NIS}</p>
                        <p>{s.UTS}</p>
                        <p>{s.UAS}</p>
                        <p>{s.Tugas}</p>
                        <button className='hover:cursor-pointer'>
                            <Icon icon={FolderWriteIcon}/>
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
                {EditMenu}
                {/* {ReportMenu} */}
                {/* {SelectedSubject ? ClassList : SubjectList} */}
            </div>
        </div>
    );
}