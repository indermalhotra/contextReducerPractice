import Header from "./Heder";
import Profile from "./profile";
import Footers from "./Footers";
import "./styles.css";
import UserContext from "./UserContext";

export default function App() {
  return (
    <UserContext.Provider
      value={{
        name: "Inder",
        age: "43",
        email: "inder @gmail.com",
        city: "delhi",
        profession: "developer",
      }}
    >
      <div className="App">
        <Header />
        <Profile />
        <Footers />
      </div>
    </UserContext.Provider>
  );
}
