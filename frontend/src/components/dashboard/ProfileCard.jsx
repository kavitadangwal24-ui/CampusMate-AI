
import { useSelector } from "react-redux";
import { UserRound, Mail, GraduationCap } from "lucide-react";

function ProfileCard() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="profile-card">
      <div className="profile-avatar">
        <UserRound size={30} />
      </div>

      <div className="profile-details">
        <h3>{user?.name || "Student"}</h3>
        <p>
          <Mail size={15} />
          {user?.email || "No email available"}
        </p>
        <span>
          <GraduationCap size={15} />
          {user?.level || "Beginner"} Learner
        </span>
      </div>
    </div>
  );
}

export default ProfileCard;
