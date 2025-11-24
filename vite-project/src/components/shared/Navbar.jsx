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
    <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-20 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-900">
              Work<span className="text-blue-600">Hive</span>
            </h1>
          </Link>
        </div>

        {/* Navigation Links - Centered */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex font-medium items-center gap-8 text-gray-600">
            <li className="hover:text-blue-600 transition-colors cursor-pointer"><Link to="/">Home</Link></li>
            <li className="hover:text-blue-600 transition-colors cursor-pointer"><Link to="/jobs">Find Jobs</Link></li>
            <li className="hover:text-blue-600 transition-colors cursor-pointer"><Link to="/browse">Companies</Link></li>
            <li className="hover:text-blue-600 transition-colors cursor-pointer"><Link to="/feed">Feed</Link></li>
          </ul>
        </div>

        {/* Auth Buttons / Profile */}
        <div className="flex items-center gap-4">
          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" className="text-gray-600 hover:text-blue-600 font-medium">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg font-medium shadow-sm transition-all">Sign Up</Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer border border-gray-200 shadow-sm h-10 w-10 hover:ring-2 hover:ring-blue-100 transition-all">
                  <AvatarImage
                    src={user?.profile?.profilePhoto || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user?.fullname || "User")}
                    alt={user?.fullname || 'User'}
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4 bg-white border border-gray-100 shadow-xl rounded-xl mr-4">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="border border-gray-100 h-12 w-12">
                    <AvatarImage
                      src={user?.profile?.profilePhoto || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user?.fullname || "User")}
                      alt={user?.fullname || 'User'}
                    />
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{user?.fullname}</h4>
                    <p className="text-sm text-gray-500 line-clamp-1">{user?.profile?.bio || "No bio available"}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-gray-600">
                  {user.role === 'student' && (
                    <Link to="/profile" className="flex items-center gap-3 p-2 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                      <User2 className="w-4 h-4" />
                      <span className="text-sm font-medium">View Profile</span>
                    </Link>
                  )}
                  {user.role === 'recruiter' && (
                    <>
                      <Link to="/admin/companies" className="flex items-center gap-3 p-2 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                        <User2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Manage Companies</span>
                      </Link>
                      <Link to="/admin/jobs" className="flex items-center gap-3 p-2 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                        <User2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Manage Jobs</span>
                      </Link>
                    </>
                  )}
                  <div onClick={logoutHandler} className="flex items-center gap-3 p-2 hover:bg-red-50 text-gray-700 hover:text-red-600 rounded-lg transition-colors cursor-pointer">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">Logout</span>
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