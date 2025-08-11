import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Articles from './pages/admin/Articles';
import Users from './pages/admin/Users';
import CreateArticle from './pages/admin/Articles/Create';
import CreateUser from './pages/admin/Users/Create';
import EditArticle from './pages/admin/Articles/Edit';
import EditUser from './pages/admin/Users/Edit';
import Setting from './pages/admin/Setting';
import NotFound from './pages/NotFound';
// import Login from './pages/Login';
import UserLayout from './layouts/UserLayout';
import Home from './pages/user/Home';
// import ArticleDetail from './pages/ArticleDetail';

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        {/* <Route path="articles/:id" element={<ArticleDetail />} /> */}
        {/* <Route path="login" element={<Login />} /> */}
      </Route>

      {/* Admin Routes - Protected */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        
        {/* Article Management */}
        <Route path="articles">
          <Route index element={<Articles />} />
          <Route path="create" element={<CreateArticle />} />
          <Route path="edit/:id" element={<EditArticle />} />
        </Route>
        
        {/* User Management */}
        <Route path="users">
          <Route index element={<Users />} />
          <Route path="create" element={<CreateUser />} />
          <Route path="edit/:id" element={<EditUser />} />
        </Route>
        
        {/* Settings */}
        <Route path="settings" element={<Setting />} />
      </Route>

      {/* 404 Handler */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;