export async function Logout(){
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user:pfpUrl");
    localStorage.removeItem("user:menu");
}