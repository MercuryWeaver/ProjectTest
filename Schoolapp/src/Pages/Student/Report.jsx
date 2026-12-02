import api from '../../api/SchoolApi';
import { useNavigate, Navigate, useSearchParams } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';

export async function getStudentReport(acad_year, semester) {
  const yearquery = encodeURIComponent(acad_year);
  const response = await api.get(
    `/student/me/report?academic_year=${yearquery}&semester=${semester}`
  );
  return response.data;
}

const COLGROUP = (
  <colgroup>
    <col style={{ width: '35%' }} />
    <col style={{ width: '10%' }} />
    <col style={{ width: '55%' }} />
  </colgroup>
);

const SCORE_TABLE_CLASS = 'w-full table-fixed border-collapse text-[12px]';

export default function ReportPrintable() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const nis = searchParams.get('nis');
  const acad_year = searchParams.get('academic_year');
  const semester = searchParams.get('semester');

  const componentRef = useRef(null);
  const measureRef = useRef(null);

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pages, setPages] = useState(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `${nis}_${semester}_${acad_year}`,
    onBeforePrint: () => document.fonts.ready,
  });

  // ---- Fetch ----
  useEffect(() => {
    if (!acad_year || !semester) {
      navigate('/Ooops', { replace: true });
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    getStudentReport(acad_year, semester)
      .then((res) => { if (!cancelled) setReport(res); })
      .catch((err) => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [acad_year, semester, navigate]);

  // ---- Measure + shard ----
  useEffect(() => {
    if (!report || !measureRef.current) return;
    let cancelled = false;

    (async () => {
      await document.fonts.ready;
      if (cancelled) return;

      const measure = measureRef.current;

      // === A4 content height, measured from a REAL A4 sentinel ===
      const a4 = measure.querySelector('[data-mh="a4"]');
      const a4Style = getComputedStyle(a4);
      const a4ContentH =
        a4.getBoundingClientRect().height -
        parseFloat(a4Style.paddingTop) -
        parseFloat(a4Style.paddingBottom);

      const headerH = measure.querySelector('[data-mh="header"]').getBoundingClientRect().height;
      const footerH = measure.querySelector('[data-mh="footer"]').getBoundingClientRect().height;
      const endContentH = measure.querySelector('[data-mh="endcontent"]').getBoundingClientRect().height;
      const tableHeaderH = measure.querySelector('[data-mhead]').getBoundingClientRect().height;

      const DIVIDER = 1;
      const SAFETY = 10;
      const usableNormal =
        a4ContentH - headerH - footerH - DIVIDER * 2 - tableHeaderH - SAFETY;

      // sanity log — remove after confirming
      console.log('[shard] a4=%d pageHeader=%d pageFooter=%d tableHeader=%d endContent=%d usable=%d',
        a4ContentH, headerH, footerH, tableHeaderH, endContentH, usableNormal);

      // === row heights (each in its own table, same width, tbody-only) ===
      const rowNodes = measure.querySelectorAll('[data-mrow]');
      const rowHeights = Array.from(rowNodes, (n) => n.getBoundingClientRect().height);

      const items = report.score ?? [];

      // === greedy shard with usableNormal ===
      const pageRows = [];
      let current = [];
      let used = 0;

      for (let i = 0; i < items.length; i++) {
        const h = rowHeights[i] ?? 0;
        if (h > usableNormal) {                     // single row too tall
          if (current.length) { pageRows.push(current); current = []; used = 0; }
          pageRows.push([i]);
          continue;
        }
        if (used + h > usableNormal) {
          pageRows.push(current);
          current = [];
          used = 0;
        }
        current.push(i);
        used += h;
      }
      if (current.length) pageRows.push(current);
      if (pageRows.length === 0) pageRows.push([]);

      // === make room for EndContent on last page ===
      let guard = 0;
      while (guard++ < 500) {
        const lastIdx = pageRows.length - 1;
        const lastRows = pageRows[lastIdx];
        const lastUsed = lastRows.reduce((s, i) => s + (rowHeights[i] ?? 0), 0);

        if (lastUsed + endContentH <= usableNormal) break;    // fits
        if (lastRows.length === 0) break;                     // EndContent alone overflows — accept

        const popped = lastRows.pop();
        if (lastRows.length === 0) {
          // page became empty — put the popped row on its own page before it
          pageRows.splice(lastIdx, 0, [popped]);
        }
      }

      const finalPages = pageRows.map((list) => list.map((i) => items[i]));
      if (!cancelled) setPages(finalPages);
    })();

    return () => { cancelled = true; };
  }, [report, nis, acad_year, semester]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!report) return <Navigate to="/Ooops" replace />;

  // ---- building blocks ----
  function ScoreHeader() {
    return (
      <thead>
        <tr>
          <th className="border border-black p-1 text-left">Mata Pelajaran</th>
          <th className="border border-black p-1 text-left">Nilai</th>
          <th className="border border-black p-1 text-left">Catatan Guru</th>
        </tr>
      </thead>
    );
  }

  function ScoreTable({ rows, showHeader }) {
    return (
      <table className={SCORE_TABLE_CLASS}>
        {COLGROUP}
        {showHeader && <ScoreHeader />}
        <tbody>
          {rows.map((s, i) => (
            <tr key={i}>
              <td className="border border-black p-1 align-top">{s.subject_name}</td>
              <td className="border border-black p-1 align-top">
                {((s.tugas + s.uts + s.uas) / 3).toFixed(2)}
              </td>
              <td className="border border-black p-1 align-top">{s.teacher_note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  function EndContent() {
    const att = report.attendace_summary ?? {};
    // overflow-hidden prevents children's margins collapsing out,
    // so its measured height is accurate.
    return (
      <div className="overflow-hidden">
        <div>
          <p></p>
          <table className="w-50 table-fixed border-collapse text-[12px]">
            <colgroup>
              <col style={{ width: '80%' }} />
              <col style={{ width: '20%' }} />
            </colgroup>
            <tbody>
              {[
                ['Sakit', att.sakit],
                ['Izin', att.izin],
                ['Tanpa Keterangan', att.alpa],
              ].map(([label, value]) => (
                <tr key={label}>
                  <td className="border border-black p-1 align-top">{label}</td>
                  <td className="border border-black p-1 align-top">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <div className="flex w-full mt-2 text-[12px]">
            <div className="flex flex-col items-center w-50 ml-0 mr-auto">
              <p>Mengetahui</p>
              <p>Orang Tua/Wali,</p>
              <p className="mt-10">.................................</p>
            </div>
            <div className="flex flex-col items-center w-50 ml-auto mr-0">
              <p>Mengetahui</p>
              <p>Wali Kelas,</p>
              <p className="mt-10 underline font-bold">{report.homeRoom_teacher_name}</p>
              <p>NIP. {report.homeRoom_teacher_nip}</p>
            </div>
          </div>
          <div className="flex w-full">
            <div className="flex flex-col items-center w-50 ml-auto mr-auto">
              <p>Mengetahui</p>
              <p>Kepala Sekolah,</p>
              <p className="mt-10 underline font-bold">I Kadek Karisma Dana</p>
              <p>NIP. 13371337</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function PageHeader() {
    return (
      <div className="w-full h-[3cm] grid grid-cols-[1fr_1fr_1fr] text-[12px]">
        <div>Nama</div>         <div>: {report.name}</div>   <div className='flex'><div>Kelas</div><div className='text-right'>: {report.class_name}</div></div>
        <div>NIS</div>          <div>: {nis}</div>           <div className='flex'><div>Semester</div>        <div className='text-right'>: {semester}</div></div>
        <div>Nama Sekolah</div> <div>: SMA 1 Konoha</div>    <div className='flex'><div>Tahun Pelajaran</div> <div className='text-right'><p>: {acad_year}</p></div></div>
        <div>Alamat</div>       <div>: Jl. Ahmad Yani No. 45, Buleleng, Bali</div>
      </div>
    );
  }

  function PageFooter({ page, total }) {
    // pt-1 instead of mt-1 so height is deterministic (padding never collapses)
    return (
      <div className="flex w-full h-[3cm] text-[8px] pt-1">
        <div className="grid grid-cols-5 mr-auto ml-2 text-center">
          <p>{report.class_name}</p>
          <p>|</p>
          <p>{report.name}</p>
          <p>|</p>
          <p>{nis}</p>
        </div>
        <p className="ml-auto mr-2">Halaman : {page} / {total}</p>
      </div>
    );
  }

  function Page({ rows, page, total, isLast }) {
    const showHeader = rows.length > 0;
    return (
      <div className="flex flex-col w-[21cm] h-[29.7cm] box-border overflow-hidden p-[1.5cm] bg-white">
        <div className="w-full shrink-0"><PageHeader /></div>
        <div className="w-full h-px bg-black shrink-0 mb-3" />

        <div className="flex-1 min-h-0 overflow-hidden">
          <ScoreTable rows={rows} showHeader={showHeader} />
          {isLast && <EndContent />}
        </div>

        <div className="w-full h-px bg-black shrink-0" />
        <div className="shrink-0"><PageFooter page={page} total={total} /></div>
      </div>
    );
  }

  // ---- off-screen measuring container ----
  // A4 sentinel gives us the true content height of a page regardless of
  // whether componentRef has rendered yet. The header is measured ONCE in
  // its own table; each row is measured in a tbody-only table so the header
  // isn't counted once per row.
  const measuring = (
    <div
      ref={measureRef}
      aria-hidden
      style={{
        position: 'fixed',
        left: '-10000px',
        top: 0,
        width: '21cm',
        padding: '1.5cm',
        boxSizing: 'border-box',
        visibility: 'hidden',
        fontFamily: '"Times New Roman", Times, serif',
        fontSize: '12px',
      }}
    >
      <div
        data-mh="a4"
        style={{ width: '21cm', height: '29.7cm', padding: '1.5cm', boxSizing: 'border-box' }}
      />
      <div data-mh="header"><PageHeader /></div>
      <div data-mh="footer"><PageFooter page={1} total={1} /></div>
      <div data-mh="endcontent"><EndContent /></div>

      {/* table header, measured ONCE */}
      <table className={SCORE_TABLE_CLASS} data-mhead>
        {COLGROUP}
        <ScoreHeader />
        <tbody />
      </table>

      {/* per-row tables — tbody only, no header */}
      {(report.score ?? []).map((s, i) => (
        <table key={i} className={SCORE_TABLE_CLASS} data-mrow>
          {COLGROUP}
          <tbody>
            <tr>
              <td className="border border-black p-1 align-top">{s.subject_name}</td>
              <td className="border border-black p-1 align-top">
                {((s.tugas + s.uts + s.uas) / 3).toFixed(2)}
              </td>
              <td className="border border-black p-1 align-top">{s.teacher_note}</td>
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );

  const totalPages = pages?.length ?? 0;

  return (
    <div className="flex flex-col w-full h-full justify-center text-[12px]">
      {measuring}

      <div
        ref={componentRef}
        className="flex flex-col bg-white font-['Times_New_Roman',Times,serif]"
      >
        {pages
          ? pages.map((rows, i) => (
              <Page
                key={i}
                rows={rows}
                page={i + 1}
                total={totalPages}
                isLast={i === totalPages - 1}
              />
            ))
          : null}
      </div>

      <button className="SaveButton" onClick={handlePrint}>
        <p>Download</p>
      </button>
    </div>
  );
}