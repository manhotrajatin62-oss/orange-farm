import Sidebar from "./components/sidebar/Sidebar";
import Dashboard from "./pages/dashboard/Dashboard";

const App = () => {
  return (
    <>
      <main>
        <Sidebar />
        <Dashboard />
      </main>
    </>
  );
};

export default App;
