import styled from 'styled-components';
import axios from 'axios';
import React, { useState } from 'react';
import Chart from '../StudentHome/chart';

const lineData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Sales 2024',
      data: [80, 95, 78, 79, 80, 82],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.5)',
      tension: 0,
      fill: false,
    },
  ],
};

const options = {
  scales: { y: { min: 0, max: 100 } },
};

const ChartWrapper = styled.div`
  width: 50%;
  min-width: 300px;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Sandbox = () => {
  const [selectedFile, setSelectedFile] = useState(null);

  const onFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const onFileUpload = () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append('myFile', selectedFile, selectedFile.name);
    axios.post('api/uploadfile', formData);
  };

  const fileData = () => {
    if (selectedFile) {
      return (
        <div>
          <h2>File Details:</h2>
          <p>File Name: {selectedFile.name}</p>
          <p>File Type: {selectedFile.type}</p>
          <p>
            Last Modified:{' '}
            {new Date(selectedFile.lastModified).toDateString()}
          </p>
        </div>
      );
    }
    return (
      <div>
        <br />
        <h4>Choose before Pressing the Upload button</h4>
      </div>
    );
  };

  return (
    <div style={{ padding: '20px', display: 'grid', gap: '40px' }}>
      <ChartWrapper>
        <Chart type="line" data={lineData} options={options} />
      </ChartWrapper>

      <div>
        <input type="file" onChange={onFileChange} />
        <button onClick={onFileUpload}>Upload!</button>
        {fileData()}
      </div>
    </div>
  );
};

export default Sandbox;