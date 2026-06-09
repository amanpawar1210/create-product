import { Routes, Route } from "react-router-dom";
import MainLayout from "./app/layouts/MainLayout";
import { appRoutes } from "./AppRoutes";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {appRoutes.map((route, i) => (
          <Route key={i} path={route.path} element={route.element} />
        ))}
      </Route>
    </Routes>
  );
}

export default App;