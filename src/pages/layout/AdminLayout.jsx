import { Navigate, Routes, Route } from "react-router-dom";

import Adminsidebar from "../../components/Adminsidebar";
import Dashboard from "../admin/Dashboard";
import Users from "../admin/Users";
import MyListings from './../admin/MyListings';
import AddProperty from './../addProperty/AddProperty';
import EditProperty from './../editProperty/EditProperty';
import AdminHeader from './../../components/AdminHeader';
import Enquiries from "../admin/Enquiries";
import UserDetails from "../admin/UserDetails";
import RoleRoute from "../../components/RoleRoute";
import { useAuth } from "../../hooks/useAuth";
import { ROLES } from "../../utils/roles";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  return (
    <div className="admin-shell">
      <AdminHeader adminName={user.full_name} onLogout={logout} />
      <div className="admin-body">
        <Adminsidebar user={user} />
        <div className="admin-content">
          <Routes>
            <Route path="/" element={user.role === ROLES.ADMIN ? <Dashboard user={user} /> : <Navigate to="/admin/my-listings" replace />} />
            <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
              <Route path="users" element={<Users />} />
              <Route path="users/:id" element={<UserDetails currentUser={user} />} />
            </Route>
            <Route path="enquiries" element={<Enquiries user={user} />} />
            <Route path="my-listings" element={<MyListings />} />
            <Route path="add-property" element={<AddProperty />} />
            <Route path="edit-property/:id" element={<EditProperty />} />
          </Routes>
        </div>
      </div>
    </div>

  );
};

export default AdminLayout;
