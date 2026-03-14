import Header from "./Heder";
import Profile from "./profile";
import "./styles.css";
import UserContext from "./UserContext";

export default function App() {
  return (
    <UserContext.Provider value={{ name: "Inder", Age: "43" }}>
      <div className="App">
        <Header />
        <Profile Profile />
      </div>
    </UserContext.Provider>
  );
}
