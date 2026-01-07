import Sidebar from "./components/sidebar/Sidebar"
import Dashboard from "./pages/dashboard/Dashboard"

const App = () => {
  return (
    <>
    <header>
      <Sidebar/>
    </header>

    <main>
       <Dashboard/>
    </main>

    <footer>

    </footer>
    </>
  )
}

export default App