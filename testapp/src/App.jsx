import { useState, useRef } from 'react'; // Tambahkan useRef
import { useReactToPrint } from 'react-to-print'; // Import library
import './App.css'

const Student_Name = '|||||||||||||||||||||||||||||||||||||||||||||||||||||||'; //abt 50  characters
const Student_NIS = '215/595959';
const School_Name = 'SMA Negeri 1';
const School_Address = 'Jl. WR Supratman No.1';
const School_Year = '2020';
const Semester = '1';
const Class = '10';
const Homeroom_Teacher = 'Mr. Jonnathan Doe';
const PageNumber = '1';
const NIP = '1234567890';
const RAPPORT_ROWS = [
  { Num: 1, Subject: 'Math',   UTS: 90,  UAS: 92, Tugas: 92, Average: 91, Attainment: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.' },
  { Num: 2, Subject: 'Physics',   UTS: 85,  UAS: 92, Tugas: 92, Average: 89, Attainment: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.' },
  { Num: 3, Subject: 'Chemistry', UTS: 92,  UAS: 92, Tugas: 92, Average: 92, Attainment: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.' },
  { Num: 4, Subject: 'Biology',   UTS: 88,  UAS: 92, Tugas: 92, Average: 90, Attainment: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.' },
  { Num: 5, Subject: 'English',    UTS: 95,  UAS: 92, Tugas: 92, Average: 93, Attainment: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.' },
  { Num: 6, Subject: 'English',    UTS: 95,  UAS: 92, Tugas: 92, Average: 93, Attainment: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.' },

]

function App() {
  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef, // Menunjuk ke ref yang kita buat
    documentTitle: `${Student_NIS}_${Semester}_${School_Year}`, // Nama file PDF nanti
  });
  return (
    <>
      <div className="Rapport" ref={componentRef}>
        <div className="RapportHeader">
          <span>Name</span>           <span>: {Student_Name}</span>         <span>Kelas</span>            <span>: {Class}</span>
          <span>NIS/NISN</span>       <span>: {Student_NIS}</span>          <span>Semester</span>         <span>: {Semester}</span>
          <span>Nama Sekolah</span>   <span>: {School_Name}</span>          <span>Tahun Pelajaran</span>  <span>: {School_Year}</span>
          <span>Alamat</span>         <span>: {School_Address}</span>
        </div>

        <table className="RapportTable">
          <thead>
            <tr>
              <th>Num</th>
              <th>Subject</th>
              <th>UTS</th>
              <th>UAS</th>
              <th>Tugas</th>
              <th>Average</th>
              <th>Attainment</th>
            </tr>
          </thead>
          <tbody>
            {RAPPORT_ROWS.map(row => (
              <tr key={row.Num}>
                <td>{row.Num}</td>
                <td>{row.Subject}</td>
                <td>{row.UTS}</td>
                <td>{row.UAS}</td>
                <td>{row.Tugas}</td>
                <td>{row.Average}</td>
                <td>{row.Attainment}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="Absence">
          <div className="h">Absence</div>

          <table className="AbsenceTable">
            <tbody>
              <tr><th>Sakit</th>    <td>1</td></tr>
              <tr><th>Izin</th>     <td>1</td></tr>
              <tr><th>No Cause</th> <td>1</td></tr>
            </tbody>
          </table>
        </div>

        <div className="SupportingWords">
          <div className="h">Homeroom Teacher's Notes</div>

          <div className="Message">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.
          </div>
        </div>
        
        <div className="SignRow">
          <div className="Parent">
            <div className="Title">
              <p>Acknowledging</p>
              <p>Parent/Guardian,</p>
            </div>
            <div className="Name"><p>............................</p></div>
          </div>

          <div className="Signage">
            <div className="Title">
              <p>............................</p>
              <p>Homeroom Teacher,</p>
            </div>
            <div className="Name">
              <p>{Homeroom_Teacher}</p>
              <p>NIP.{NIP}</p>
            </div>
          </div>
        </div>
        
        <div className="SignRow">
            <div className="Principal">
              <div className="Title">
                <p>Acknowledging</p>
                <p>School Principal,</p>
              </div>
              <div className="Name">
                <p>{Homeroom_Teacher}</p>
                <p>NIP.{NIP}</p>
              </div>
            </div>

        </div>

        <div className="PageFooter">
          <div className="Left">
            {Class} | {Student_Name} | {Class}
          </div>
          <div className="Right">Page : {PageNumber}</div>
        </div>
      </div>

      <button className="SaveButton" onClick={handlePrint}>
        Download
      </button>
    </>
  )
}

export default App
