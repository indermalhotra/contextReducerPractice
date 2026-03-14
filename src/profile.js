import { useContext } from "react";
import UserContext from "./UserContext";

const Profile = () => {
  const profile = useContext(UserContext);
  const { Age } = profile;
  return <div>Profile: Age {Age}</div>;
};
export default Profile;
