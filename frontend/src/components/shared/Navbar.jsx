import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Navbar = () => {
  const { user } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white/10 backdrop-blur-lg shadow-2xl">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
        <h1 className="text-2xl font-bold">
          Hire <span className="text-[#565656] animated-gradient-text">Botics</span>
        </h1>

        <div className="flex items-center gap-12">
          <ul className="flex font-medium items-center gap-5 text-gray-700">
            {user && user.role === 'recruiter' ? (
              <>
                <li className="hover:text-[#2ab5e8]"><Link to="/">Home</Link></li>
                <li className="hover:text-[#3d2ae8]"><Link to="/jobs">Jobs</Link></li>
                <li className="hover:text-[#7D2AE8]"><Link to="/feed">Feed</Link></li>
                <li className="hover:text-[#868787]"><Link to="/admin/companies">Companies</Link></li>
                <li className="hover:text-[#3d2ae8]"><Link to="/admin/jobs">Admin Jobs</Link></li>
              </>
            ) : (
              <>
                <li className="hover:text-[#2ab5e8]"><Link to="/">Home</Link></li>
                <li className="hover:text-[#3d2ae8]"><Link to="/jobs">Jobs</Link></li>
                <li className="hover:text-[#7D2AE8]"><Link to="/feed">Feed</Link></li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#2008ff] hover:bg-[#2c22b8] text-white">Signup</Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage
                    src={user?.profile?.profilePhoto || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user?.fullname || "User")}
                    alt={user?.fullname || 'User'}
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage
                      src={user?.profile?.profilePhoto || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user?.fullname || "User")}
                      alt={user?.fullname || 'User'}
                    />
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{user?.fullname}</h4>
                    <p className="text-sm text-muted-foreground">{user?.profile?.bio}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mt-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <User2 className="w-4 h-4" />
                    <Button variant="link" className="p-0">
                      <Link to="/profile">View Profile</Link>
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <LogOut className="w-4 h-4 text-red-500" />
                    <Button onClick={logoutHandler} variant="link" className="text-red-500 p-0">
                      Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

