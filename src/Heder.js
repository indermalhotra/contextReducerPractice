import { useContext } from "react";
import UserContext from "./UserContext";

const Header = () => {
  const headerVal = useContext(UserContext);
  const { name, Age } = headerVal;
  return <div> Welcome {name}</div>;
};
export default Header;
