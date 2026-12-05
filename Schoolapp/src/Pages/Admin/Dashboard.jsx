import Icon from '../../Components/icon';
import SP from '../../assets/icons/SinglePerson.svg?react';
import ThreeP from '../../assets/icons/3People.svg?react';
import TeachBoard from '../../assets/icons/TeachingBoard.svg?react';
import CVThing from '../../assets/icons/CVFileThing.svg?react';
import { Doughnut, Line } from 'react-chartjs-2';
import Amogus from '../../assets/icons/AmogusBanner.png';
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
    Chart as ChartJS,
    ArcElement,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    ArcElement,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
);

function GraphChart({ data }) {
    const chartoptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' },
        },
    };

    const chartdata = {
        labels: (data ?? []).map((p) => `${p.entry_year}`),
        datasets: [
            {
                label: 'Siswa Mendaftar',
                data: (data ?? []).map((p) => p.total_student),
                borderColor: 'rgb(255, 99, 132)',
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
        ],
    };

    return (
        <div className="w-187.5 h-120 p-4 mb-auto">
            <Line options={chartoptions} data={chartdata} />
        </div>
    );
}

function DoughnutChart({data}) {
    const [activeIndex, setActiveIndex] = useState(null);

    const labels = (data ?? []).map(p => `${p.room_type}`);
    const values = (data ?? []).map(p => p.total);

    const solidColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

    const chartoptions = {
        maintainAspectRatio: false,
        responsive: true,
        cutout: '65%',
        plugins: {
            legend: { position: 'bottom' },
            tooltip: { enabled: false },
        },
        onHover: (event, elements) => {
            setActiveIndex(elements.length ? elements[0].index : null);
        },
    };

    const chartdata = {
        labels,
        datasets: [
            {
                label: '# of Votes',
                data: values,
                backgroundColor: solidColors.map((color, i) =>
                    activeIndex === null || activeIndex === i ? color : `${color}40`
                ),
                borderWidth: 0,
                hoverOffset: 25,
                offset:
                    activeIndex !== null
                        ? solidColors.map((_, i) => (i === activeIndex ? 25 : 0))
                        : 0,
            },
        ],
    };

    const total = values.reduce((a, b) => a + b, 0);

    return (
        <div
            className="w-187.5 h-120 ml-auto mr-auto relative"
            onMouseLeave={() => setActiveIndex(null)}
        >
            <Doughnut options={chartoptions} data={chartdata} />

            {/* Center label — pointer-events-none so it never blocks hover */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                {activeIndex !== null ? (
                    <>
                        <span className="text-sm text-gray-500">{labels[activeIndex]}</span>
                        <span className="text-3xl font-bold">{values[activeIndex]}</span>
                        <span className="text-xs text-gray-400">
                            {((values[activeIndex] / total) * 100).toFixed(1)}%
                        </span>
                    </>
                ) : (
                    <>
                        <span className="text-sm text-gray-500">Total</span>
                        <span className="text-3xl font-bold">{total}</span>
                    </>
                )}
            </div>
        </div>
    );
}

const PAGE_SIZE = 3;

// Max 3 buttons.
// - first page selected   -> [1, 2, 3]              flush left
// - last page selected    -> [max-2, max-1, max]     flush right
// - anything in between   -> [cur-1, cur, cur+1]     centered
function getPageWindow(cur, max) {
    if (max <= 3) return Array.from({ length: max }, (_, i) => i + 1);
    if (cur === 1) return [1, 2, 3];
    if (cur === max) return [max - 2, max - 1, max];
    return [cur - 1, cur, cur + 1];
}

export default function AdminDashboard({data, loading, error}) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {props.error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    return <DashboardContent data={data} />;
}

function DashboardContent({ data }) {
    const [CurPage, setCurPage] = useState(1);
    const [MaxPage, setMaxPage] = useState(1);
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const day = days[now.getDay()];
    const time = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    const date = now.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    // ---- Pagination wiring ----
    // Adjust `allRows` to match the actual shape of `data`.
    // If data is already an array, use:  const allRows = Array.isArray(data) ? data : [];
    const allRows = data?.data_summary ?? [];
    const totalPages = Math.max(1, Math.ceil(allRows.length / PAGE_SIZE));
    useEffect(() => {
        setMaxPage(totalPages);
        if (CurPage > totalPages) setCurPage(totalPages);
    }, [totalPages, CurPage]);

    const start = (CurPage - 1) * PAGE_SIZE;
    const visibleRows = allRows.slice(start, start + PAGE_SIZE);
    const pageWindow = getPageWindow(CurPage, MaxPage);
    const isFirst = CurPage === 1;
    const isLast = CurPage === MaxPage;
    const groupAlign = isFirst ? 'justify-start' : isLast ? 'justify-end' : 'justify-center';

    return (
        <div className="w-383.5 h-full flex flex-col">
            {/* Banner */}
            <div className="flex flex-row">
                <div
                    className="h-61.75 w-full text-98-white flex-col gap-3.75 flex rounded-[15px] pl-7.5 pt-15"
                    style={{
                        backgroundImage: `url(${Amogus}), linear-gradient(to right, var(--color-light-blue), var(--color-deep-blue))`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 0, 0 0',
                    }}
                >
                    <p className="font-bold text-5xl">Selamat Datang, </p>
                    <p className="font-extralight text-2xl">{date}</p>
                    <p className="font-normal text-2xl">
                        Satu jam belajar hari ini adalah investasi besar untuk masa depanmu
                    </p>
                </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-4 shrink-0 gap-[32.5px] h-45 mt-5.75">
                <div className="flex flex-col bg-98-white rounded-[15px] gap-4.25">
                    <p className="text-[20px] text-coal-black ml-6.5 mt-5.25">Total Siswa</p>
                    <div className='flex w-full h-17.75 justify-center items-center gap-2.5'>
                        <Icon icon={SP} iconClassName='[&_path]:fill-deep-blue' boxClassName=''/>
                        <p className='text-[70px] font-bold leading-none text-deep-blue'>{data.total_student}</p>
                    </div>
                </div>

                <div className="flex flex-col bg-98-white rounded-[15px] gap-4.25">
                    <p className="text-[20px] text-coal-black ml-6.5 mt-5.25">Total Guru</p>
                    <div className='flex w-full h-17.75 justify-center items-center gap-2.5'>
                        <Icon icon={TeachBoard} iconClassName='' boxClassName='w-17.5 h-14' />
                        <p className='text-[70px] font-bold leading-none text-deep-blue'>{data.total_class}</p>
                    </div>
                </div>

                <div className="flex flex-col bg-98-white rounded-[15px] gap-4.25">
                    <p className="text-[20px] text-coal-black ml-6.5 mt-5.25">Total Guru</p>
                    <div className='flex w-full h-17.75 justify-center items-center gap-2.5'>
                        <Icon icon={ThreeP} iconClassName='' boxClassName='w-16.75 h-11.75'/>
                        <p className='text-[70px] font-bold leading-none text-deep-blue'>{data.total_teacher}</p>
                    </div>
                </div>

                <div className="flex flex-col bg-98-white rounded-[15px] gap-4.25">
                    <p className="text-[20px] text-coal-black ml-6.5 mt-5.25">Total Guru</p>
                    <div className='flex w-full h-17.75 justify-center items-center gap-2.5'>
                        <Icon icon={CVThing} iconClassName='' boxClassName='w-17.5 h-14' />
                        <p className='text-[30px] font-bold leading-none text-deep-blue'>{data.curriculum_name}</p>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-2 gap-7.5 h-120 mt-7.5">
                <div className="flex bg-98-white rounded-[15px] h-120">
                    <GraphChart data={data.student_per_year}/>
                </div>
                <div className="flex bg-98-white rounded-[15px] h-120">
                    <DoughnutChart data={data.rooms_by_type}/>
                </div>
            </div>

            {/* Table */}
            <div className="mt-7.5 h-90.5 pl-7.5 pr-7.5 justify-center">
                <div className="bg-linear-to-r from-deep-blue from-12% via-light-blue via-45% to-deep-blue to-82% w-full rounded-[15px] h-15 grid gap-5 grid-cols-[1fr_1fr_1fr_1fr] items-center text-center text-[20px] text-98-white">
                    <p>Jurusan</p>
                    <p>Kelas</p>
                    <p>Total Siswa</p>
                    <p>Total Kelas</p>
                </div>

                <div className="mt-7.5 h-50.75 w-full flex flex-col gap-2.5">
                    {visibleRows.map((row, i) => (
                        <div
                            key={row.id ?? i}
                            className=" bg-98-white h-15 grid grid-cols-[1fr_1fr_1fr_1fr] gap-x-5
                            items-center text-center text-[20px] text-coal-black
                            "
                        >
                            <p>{row.major}</p>
                            <p>{row.grade}</p>
                            <p>{row.total_student   }</p>
                            <p>{row.total_class}</p>
                        </div>
                    ))}
                </div>

                {/* Page selector — max 3, flush-left at first page, flush-right at last */}
                <div className="w-full h-15 flex items-center justify-center">
                    <div className={`w-34 flex items-center gap-2 ${groupAlign}`}>
                        {pageWindow.map((p) => (
                            <button
                                key={p}
                                onClick={() => setCurPage(p)}
                                className={`w-10 h-10 rounded-full transition-colors ${
                                    p === CurPage
                                        ? 'bg-deep-blue text-98-white'
                                        : 'bg-98-white text-coal-black'
                                }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}