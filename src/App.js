import Header from "./Heder";
import Profile from "./profile";
import Footer from "./Footer";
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
        <Footer />
      </div>
    </UserContext.Provider>
  );
}
