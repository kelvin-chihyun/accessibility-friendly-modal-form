import { AppProvider } from "./_provider";
import ModalFormPage from "./components/ModalFormPage";

const App = () => (
  <AppProvider>
    <ModalFormPage />
  </AppProvider>
);

export default App;
