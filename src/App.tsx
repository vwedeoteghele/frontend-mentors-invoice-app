import { Button } from "@/components/ui/button";
import InvoiceSummaryPage from "./InvoiceSummaryPage";
import SideDrawer from "./SideDrawer";
import SideBar from "./SideBar";

function App() {
  return (
    <div className=" dark:bg-gray-900 min-h-svh bg-gray-100 grid grid-cols-1 lg:grid-cols-[100px_1fr]">
      <SideBar />
      <main className="max-w-3xl mx-auto px-auto pt-8 p-10">
        <InvoiceSummaryPage />
      </main>
    </div>
  );
}

export default App;
