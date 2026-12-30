import React from "react"
import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";

export default function App(){
  const {user,loading}=useAuth();
  if(loading)return <div className="boot-screen">Loading TaskFlow...</div>;
  return user?<Dashboard/>:<AuthPage/>;
}
