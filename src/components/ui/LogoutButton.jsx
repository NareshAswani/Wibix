import { LogOut } from "lucide-react"; // Import the logout icon from Lucide
import { Button } from "@/components/ui/button"; // Assuming you're using ShadCN Button

function LogoutButton() {
  return (
    <Button
      className="flex items-center justify-center gap-2 w-[115px] h-[40px] border border-gray-200 bg-white text-gray-700 rounded-md py-2 px-4"
    >
      <LogOut className="w-5 h-5 text-gray-700" /> {/* Logout Icon */}
      Logout {/* Text Caption */}
    </Button>
  );
}

export default LogoutButton;
