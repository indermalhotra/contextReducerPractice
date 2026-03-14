import { useContext } from "react";
import UserContext from "./UserContext";

const Footers = () => {
  const { name } = useContext(UserContext);
  return <div>Footer for {name}</div>;
};
export default Footers;
