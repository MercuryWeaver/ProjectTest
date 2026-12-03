import Icon from '../../../Components/icon';
import DownloadIcon from '../../../assets/icons/FolderDown.svg?react';
import FolderWriteIcon from '../../../assets/icons/GraphFile.svg?react';
import ArrowDownThin from '../../../assets/icons/ArrowDownThin.svg?react';
import { useState } from 'react';
import { useNavigate, Navigate } from "react-router-dom";

export default function ReportMenu({data, loading, error}) {
  const [XpanDrop, setXpanDrop] = useState(false);
  const [Filter, setFilter] = useState(null);
  const navigate = useNavigate();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return <Navigate to="/Ooops" replace />;

  const Reports = (data.report_summary ?? []).filter(r => r.is_complete).map(r => ({ Semester: r.semester, Year: r.academic_year }));
  const years = [...new Set(Reports.map(r => r.Year))];

  function ToReportPrintView(acad_year, semester){
    if (!data?.student?.nis) return <Navigate to="/Ooops" replace />;
    const NewURL = `/Report?nis=${data?.student?.nis}&academic_year=${encodeURIComponent(acad_year)}&semester=${encodeURIComponent(semester)}`
    console.log(NewURL);
    navigate(NewURL);
  }

  const AvailableFilter = (
    <div className="flex flex-col">
        <button
        onClick={() => {
            setFilter(null);
            setXpanDrop(false);
        }}
        className={`transition-colors duration-200 w-full h-15 hover:cursor-pointer hover:bg-90-white ${Filter === null ? 'text-ash-grey' : ''}`}
        >
        Semua
        </button>

        <div className="h-px bg-90-white mx-2" />

        {years.map(y => (
        <button
            key={y}
            onClick={() => {
            setFilter(y);
            setXpanDrop(false);
            }}
            className={`transition-colors duration-200 w-full h-15 hover:cursor-pointer hover:bg-90-white ${
            Filter === y ? 'text-lesser-blue' : ''
            }`}
        >
            {y}
        </button>
        ))}
    </div>
    );

  const ReportList = Reports.map(r => (
    <div key={`${r.Year}-${r.Semester}`} className="shrink-0 h-20 w-full flex bg-98-white rounded-[15px] items-center">
      <Icon
        icon={FolderWriteIcon}
        boxClassName="size-12.5"
        iconClassName="size-12.75 ml-11.75"
      />
      <p className="font-light text-2xl text-lesser-blue ml-21.75">
        Rapot Semester {r.Semester}
      </p>
      <button 
        className="hover:cursor-pointer mr-16.75 ml-auto"
        onClick={() => ToReportPrintView(r.Year, r.Semester)}
      >
        <Icon
          icon={DownloadIcon}
          boxClassName="size-12.5"
          iconClassName="w-10.5 h-9.5 [&_path]:transition-colors [&_path]:w-10.5 [&_path]:h-9.5 hover:[&_path]:fill-ash-grey"
        />
      </button>
    </div>
  ));

  return (
    <div className="w-383.5 h-full flex flex-col gap-8">
      <div className="relative w-90">
        <button
          onClick={() => setXpanDrop(v => !v)}
          className={`relative z-50 flex h-15 w-full bg-98-white hover:cursor-pointer items-center transition-[border-radius] duration-300 ${
            XpanDrop ? 'rounded-t-[15px] rounded-b-none' : 'rounded-[15px]'
          }`}
        >
          <p className={`ml-8 text-[20px] ${Filter ? 'text-coal-black' : 'text-ash-grey font-light'}`}>{Filter ? Filter : 'Tahun Ajaran'}</p>
          <Icon
            icon={ArrowDownThin}
            boxClassName="size-6 mr-3.75 ml-auto"
            iconClassName={`transition-transform duration-100 ${XpanDrop ? '+rotate-90' : 'rotate-90'}`}
          />
        </button>


        <div
          className={`absolute top-15 left-0 w-90 z-40 grid transition-[grid-template-rows] duration-150 ease-out ${
            XpanDrop ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>

          <div className="overflow-hidden rounded-b-[15px] shadow-lg bg-98-white">
            {AvailableFilter}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {ReportList}
      </div>
    </div>
  );
}