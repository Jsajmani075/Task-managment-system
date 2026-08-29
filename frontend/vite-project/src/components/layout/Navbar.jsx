import { LogOut, ListTodo } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import useAuth from "../../hooks/useAuth";
import { getErrorMessage } from "../../utils/errorHandler";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();

      toast.success("Logged out successfully");

      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-lg font-semibold text-slate-800"
        >
          <ListTodo size={22} />
          Task Manager
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-slate-600 sm:block">
            {user?.name}
          </span>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <LogOut size={17} />
            <span className="hidden sm:inline">
              Logout
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;