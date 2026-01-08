import Sidebar from "./components/sidebar/Sidebar";
import ContextProvider from "./context/Context";
import Dashboard from "./pages/dashboard/Dashboard";

const App = () => {
  return (
    <>
      <ContextProvider>
        <main>
          <Sidebar />
          <Dashboard />
        </main>
      </ContextProvider>
    </>
  );
};

export default App;
