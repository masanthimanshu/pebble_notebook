import "../style/global.css";

import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

const HomeScreen = lazy(() => import("../screens/home/HomeScreen"));
const ChatScreen = lazy(() => import("../screens/chat/ChatScreen"));
const LoginScreen = lazy(() => import("../screens/auth/LoginScreen"));

export const Router = () => {
  return (
    <Suspense>
      <Routes>
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/chat/:chatId" element={<ChatScreen />} />
      </Routes>
    </Suspense>
  );
};
