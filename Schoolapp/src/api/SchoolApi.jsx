import axios from "axios";
// URL ORIGNAL "http://100.94.68.28:8000"
//URL TESTING 
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://100.94.68.28:8000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function uploadProfilePhoto(fileObject) {
  console.log(fileObject);
  const formData = new FormData();
  formData.append("photo", fileObject); // Nama field wajib "photo"

  const response = await api.patch("/general/me/upload_photo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

export async function updateReportData(FormObject) {
  const Score = FormObject.ReportObject
  const response = await api.put(`/teacher/me/classes/${FormObject.Class_ID}/subjects/${FormObject.Subject_ID}/scores?semester=${FormObject.semester}`, [Score], {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
}

export async function Hadir(Status){
    const formdata = {
    status: Status
  }
  
  const response = await api.post(`/student/check-in`, formdata);
  return response.data;
}

export async function addRoom(formdata) {
  const response = await api.post(`/admin/me/add/rooms`, formdata);
  return response.data;
}

export async function addStudent(formdata) {
  const response = await api.post(`/admin/me/students/register`, formdata);
  return response.data;
}

export async function addTeacher(formdata) {
  const response = await api.post(`/admin/me/teacher/register`, formdata);
  return response.data;
}

export async function updateRoom(Room_ID, formdata) {
  const response = await api.post(`/admin/me/rooms/${Room_ID}/update`, formdata);
  return response.data;
}

export async function updateTeacher(NIP, formdata) {
  const response = await api.post(`/admin/me/teacher/${NIP}/update`, formdata);
  return response.data;
}

export async function updateStudent(NIS, formdata) {
  const response = await api.post(`/admin/me/student/${NIS}/update`, formdata);
  return response.data;
}

export async function deleteTeacher(nip) {
  const response = await api.delete(`/admin/me/teacher/${nip}/delete`);
  return response.data;
}

export async function deleteRoom(nip) {
  // const response = await api.delete(`/admin/me/teacher/${nip}/delete`);
  // return response.data;
}

export async function deleteStudent(nis) {
  const response = await api.delete(`/admin/me/teacher/${nis}/delete`);
  return response.data;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user_role");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;