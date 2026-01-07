import "./App.css";
import { User } from "./Person";
import { UserProvider } from "./UserContextProvider";

function App() {
  return (
    <UserProvider>
      <User name={"Chris"} age={36} isMarried={false} />
      <User name={"Colin"} age={26} isMarried={true} />
    </UserProvider>
  );
}

export default App;
