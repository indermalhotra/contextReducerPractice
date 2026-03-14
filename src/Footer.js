import { useContext } from "react";
import UserContext from "./UserContext";

const Footer = () => {
  const { name } = useContext(UserContext);
  return <div>Footer for {name}</div>;
};
export default Footer;
