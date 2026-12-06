import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./components/layout/MainLayout";
import HomePage from "./components/common/HomePage";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* لایوت والد */}
        <Route element={<MainLayout />}>
          {/* صفحه‌ای که داخل Outlet رندر می‌شود */}
          <Route path="" element={<HomePage/>}/>  
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
