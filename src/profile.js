import { useContext } from "react";
import UserContext from "./UserContext";

const Profile = () => {
  const profile = useContext(UserContext);
  const { age, email, city, profession } = profile;
  return (
    <div>
      <div>email:{email}</div>
      <div>Age: {age} </div>
      <div>City: {city} </div>
      <div>profession: {profession} </div>
    </div>
  );
};
export default Profile;
