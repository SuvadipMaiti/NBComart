'use client';

import { FormEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { useAuthRole } from '@/hooks/useAuthRole';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { UserType } from '@/types/user.types';
import { getAvatarUrl } from '@/utils/getAvatarUrl';
import { useDeliveryLocation } from '@/hooks/useDeliveryLocation';
import { DeliveryLocationType } from '@/types/deliveryLocation.types';
import Select from 'react-select';

export default function UserDashboard() {
  const {
    updateProfileSend,
    updateDeliveryAddressSend,
    updatePasswordSend,
    getUserById,
    setLogout,
  } = useAuth();
  const { getDeliveryLocations } = useDeliveryLocation();
  const [deliveryLocations, setDeliveryLocations] = useState<
    DeliveryLocationType[]
  >([]);
  const { user } = useAuthRole();
  const [updateUser, setUpdateUser] = useState<UserType | null>(null);
  const router = useRouter();

  const loadLocations = async () => {
    const response = await getDeliveryLocations({
      page: 1,
      limit: 10000,
      search: '',
    });
    const newDeliveryLocations = response?.data?.deliveryLocations || [];
    setDeliveryLocations(newDeliveryLocations);
  };

  useEffect(() => {
    loadLocations();
  }, []);

  const handleLogout = async () => {
    try {
      if (user) {
        await setLogout();
      }
    } catch (error) {
      console.log(error);
    } finally {
      Cookies.remove('user');
      Cookies.remove('token');

      toast.success('Logged out successfully');

      router.push('/login');
    }
  };

  const [form, setForm] = useState(() => ({
    name: '',
    avatar: null as File | null,
    role: 'user',
  }));

  const [deliveryAddressForm, setDeliveryAddressForm] = useState(() => ({
    deliveryAddress: '',
    deliveryLocation: '',
    phone: '',
  }));

  const [passwordForm, setPasswordForm] = useState(() => ({
    password: '',
    confirmPassword: '',
  }));

  useEffect(() => {
    if (user) {
      setUpdateUser({
        _id: user._id,
        name: user.name,
        username: user.username,
        role: user.role,
        avatar: user.avatar,
      });
      setForm({
        name: user?.name || '',
        avatar: null,
        role: user?.role || 'user',
      });
      setDeliveryAddressForm({
        deliveryAddress: user?.deliveryAddress || '',
        deliveryLocation: user?.deliveryLocation || '',
        phone: user?.phone || '',
      });
    }
  }, [user]);

  // ================= PROFILE SUBMIT =================
  const handleProfileSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const loading = toast.loading('Updating profile...');
    try {
      const res = await updateProfileSend(user?._id as string, form);
      const userData = await getUserById(user?._id as string); // refresh user data after profile update
      setUpdateUser(userData?.data); // update local state with refreshed user data
      toast.success(res?.message || 'Profile updated');
      // optional: also clear token if you store it
      Cookies.remove('user'); // remove user cookie
      Cookies.remove('token');
      router.push('/login'); // redirect
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Profile update failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  // ================= PROFILE SUBMIT =================
  const handleDeliveryAddressSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const loading = toast.loading('Updating address...');
    try {
      const res = await updateDeliveryAddressSend(
        user?._id as string,
        deliveryAddressForm,
      );
      const userData = await getUserById(user?._id as string); // refresh user data after profile update
      setUpdateUser(userData?.data); // update local state with refreshed user data
      toast.success(res?.message || 'Address updated');
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Address update failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  // ================= PASSWORD SUBMIT =================
  const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (passwordForm.password !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    const loading = toast.loading('Updating password...');

    try {
      const res = await updatePasswordSend(user?._id as string, passwordForm);
      toast.success(res?.message || 'Password updated');

      setPasswordForm({
        password: '',
        confirmPassword: '',
      });
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Password update failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-orange-400">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PROFILE CARD */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-6 backdrop-blur-xl space-y-4">
          <div className="flex flex-col items-center text-center space-y-3">
            <Image
              src={getAvatarUrl(user?.avatar)}
              alt="avatar"
              width={100}
              height={100}
              className="rounded-xl border border-white/20"
            />

            <div>
              <h2 className="text-lg font-bold text-orange-400">
                {updateUser?.name || 'User'}
              </h2>
              <p className="text-white/60 text-sm capitalize">
                {updateUser?.username || 'Username'}
              </p>
              <p className="text-white/60 text-sm capitalize">
                {updateUser?.role || 'Role'}
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-white/60">
            Manage profile & security settings
          </p>

          <button
            onClick={handleLogout}
            className="w-full mt-4 px-4 py-2 bg-red-500/90 hover:bg-red-600 text-white rounded-md transition"
          >
            Logout
          </button>
        </div>

        {/* FORMS */}
        <div className="lg:col-span-2 space-y-6">
          {/* PROFILE FORM */}
          <form
            onSubmit={handleProfileSubmit}
            className="bg-black/40 border border-white/10 rounded-xl p-6 backdrop-blur-xl"
          >
            <h2 className="text-lg font-bold text-orange-400 mb-4">
              Update Profile
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-1 p-2 rounded-md bg-white/10 outline-none text-white"
                placeholder="Enter name"
              />

              <input
                type="file"
                onChange={(e) =>
                  setForm({
                    ...form,
                    avatar: e.target.files?.[0] || null,
                  })
                }
                className="w-full mt-1 p-2 rounded-md bg-white/10 text-white"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-orange-400">
              Want to be a Seller?
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
                className="w-full mt-1 p-2 rounded-md bg-white/10 outline-none text-white"
              >
                <option value="user" className="bg-black text-white">
                  User
                </option>

                <option value="seller" className="bg-black text-white">
                  Seller
                </option>
              </select>
            </div>
            <button className="mt-4 px-4 py-2 bg-orange-500 text-black rounded-md">
              Update Profile
            </button>
          </form>
          {/* UPDATE DELIVERY ADDRESS FORM */}
          <form
            onSubmit={handleDeliveryAddressSubmit}
            className="bg-black/40 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-xl w-full"
          >
            <h2 className="text-base sm:text-lg font-bold text-orange-400 mb-4">
              Update Delivery Address
            </h2>

            <div className="space-y-4">
              <input
                value={deliveryAddressForm.deliveryAddress}
                onChange={(e) =>
                  setDeliveryAddressForm({
                    ...deliveryAddressForm,
                    deliveryAddress: e.target.value,
                  })
                }
                className="w-full h-11 sm:h-12 px-3 rounded-md bg-white/10 outline-none text-white border border-white/10 focus:border-orange-500"
                placeholder="Enter Address"
              />
              <Select
                options={deliveryLocations.map(
                  (location: DeliveryLocationType) => ({
                    value: location.title,
                    label: location.title,
                  }),
                )}
                value={
                  deliveryAddressForm.deliveryLocation
                    ? {
                        value: deliveryAddressForm.deliveryLocation,
                        label: deliveryAddressForm.deliveryLocation,
                      }
                    : null
                }
                onChange={(selected) =>
                  setDeliveryAddressForm({
                    ...deliveryAddressForm,
                    deliveryLocation: selected?.value || '',
                  })
                }
                placeholder="Search Delivery Location..."
                isSearchable
                styles={{
                  singleValue: (base) => ({
                    ...base,
                    color: 'black',
                  }),
                  input: (base) => ({
                    ...base,
                    color: 'black',
                  }),
                  option: (base) => ({
                    ...base,
                    color: 'black',
                  }),
                }}
              />
              <input
                value={deliveryAddressForm.phone}
                onChange={(e) =>
                  setDeliveryAddressForm({
                    ...deliveryAddressForm,
                    phone: e.target.value,
                  })
                }
                className="w-full h-11 sm:h-12 px-3 rounded-md bg-white/10 outline-none text-white border border-white/10 focus:border-orange-500"
                placeholder="Enter Contact No"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-black font-medium rounded-md transition-colors"
              >
                Update Address
              </button>
            </div>
          </form>

          {/* PASSWORD FORM */}
          <form
            onSubmit={handlePasswordSubmit}
            className="bg-black/40 border border-white/10 rounded-xl p-6 backdrop-blur-xl"
          >
            <h2 className="text-lg font-bold text-orange-400 mb-4">
              Change Password
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="password"
                value={passwordForm.password}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    password: e.target.value,
                  })
                }
                placeholder="New password"
                className="w-full mt-1 p-2 rounded-md bg-white/10 outline-none text-white"
              />

              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Confirm password"
                className="w-full mt-1 p-2 rounded-md bg-white/10 outline-none text-white"
              />
            </div>

            <button className="mt-4 px-4 py-2 bg-orange-500 text-black rounded-md">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
