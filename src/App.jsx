
import { Routes, Route, BrowserRouter, Router } from "react-router-dom";
import authHearders from "./api";

import ResourceCard from "./components/ResourceCard";
import LoginForm from "./components/LoginForm";
import LikeButton from "./components/LikeButton";
import Navbar from "./components/Navbar";
import Layout from "./components/Layout";
import ResourceList from "./components/ResourceList";
import RegisterForm from "./components/RegisterForm";
import UploadForm from "./components/UploadForm";
import ResourceDetail from "./components/ResourceDetail";
import Profile from "./components/Profile";
import DownloadResource from "./components/DownloadResource";
import ShimmerCard from "./components/ShimmerCard";
import EditResource from "./components/EditResource";
import Rating from "./components/Rating";

import { ThemeProvider } from "./context/ThemeContext";

import PendingSubmissions from "./components/PendingSubmissions";

import { AuthProvider, PrivateRoute } from "./context/AuthContext";

import ChangePassword from "./components/ChangePassword";
import { changePassword, requestPasswordReset, confirmPasswordReset } from "./api";

import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";

import About from "./components/About";

function App(){

    return(
        <Layout>
                <Routes>
                    <Route path="/" element={<ResourceList />} />
                    <Route path="/resources" element={ <ResourceList />} />
                    <Route path="/register" element={ <RegisterForm />} />
                    <Route path="/login" element={ <LoginForm />} />
                    <Route path="/resources/:id" element={ <ResourceDetail /> } />

                    <Route path="/download" element={<DownloadResource />} />
                    <Route path="/shimmer" element={<ShimmerCard />} />

                    <Route path="/upload" element={ <PrivateRoute><UploadForm /></PrivateRoute> } />
                    
                    <Route path="/Profile" element={ <PrivateRoute><Profile /></PrivateRoute> } />

                    <Route path="/resources/:id/edit" element={ <PrivateRoute><EditResource /></PrivateRoute> } />

                    <Route path="/Rating" element={ <PrivateRoute><Rating /></PrivateRoute> } />

        
                    <Route path="/submissions/pending" element={<PrivateRoute> <PendingSubmissions /> </PrivateRoute>}/>

                    <Route path="/Theme" element={ <PrivateRoute><ThemeProvider /></PrivateRoute> } />
                    
                    {/* path("approval-permission/", ResourceApprovalPermissionView.as_view(), name="resource-approval-permission"), */}

                    <Route path="/change-password" element={ <PrivateRoute><ChangePassword /></PrivateRoute> } />

                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />

                    <Route path="/about" element={<About />} />

                </Routes>
        </Layout>
    )

}

export default App;