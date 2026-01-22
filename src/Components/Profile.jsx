import { useForm } from "react-hook-form";
import ProfileSidebar from "./ProfileSidebar";

const Profile = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="flex bg-white min-h-screen">
        {/* LEFT */}
        <ProfileSidebar active="Profile" />

        {/* RIGHT */}
        <div className="flex-1 px-4 py-6 md:px-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-4 bg-gray-100 p-2 rounded-lg w-fit">
            {["Personal", "Education", "Experience", "Other"].map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 rounded-md text-sm ${
                  tab === "Personal"
                    ? "bg-white shadow font-medium"
                    : "text-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Card */}
          <div className="bg-white rounded-xl shadow overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-300 to-purple-600 text-white px-6 py-5">
              <h2 className="text-xl font-semibold">Personal Details</h2>
              <p className="text-sm">
                Make changes to your Profile Account here.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <Input
                label="First Name"
                error={errors.firstName}
                {...register("firstName", { required: "Required" })}
              />
              <Input label="Middle Name" {...register("middleName")} />
              <Input
                label="Last Name"
                error={errors.lastName}
                {...register("lastName", { required: "Required" })}
              />
              <Input
                label="Email"
                error={errors.email}
                {...register("email", { required: "Required" })}
              />
              <Input
                label="Phone"
                error={errors.phone}
                {...register("phone", { required: "Required" })}
              />

              <div className="lg:col-span-3">
                <label className="text-sm font-medium">
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register("address", { required: "Required" })}
                  placeholder="Type your address here."
                  className="w-full mt-1 p-3 border rounded-md"
                  rows="4"
                />
              </div>

              <Input
                label="Pin Code"
                error={errors.pincode}
                {...register("pincode", { required: "Required" })}
              />
              <Input
                label="Country"
                error={errors.country}
                {...register("country", { required: "Required" })}
              />
              <Input
                label="State"
                error={errors.state}
                {...register("state", { required: "Required" })}
              />
              <Input
                label="City"
                error={errors.city}
                {...register("city", { required: "Required" })}
              />

              <div className="lg:col-span-3">
                <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, error, ...props }) => (
  <div>
    <label className="text-sm font-medium">
      {label} <span className="text-red-500">*</span>
    </label>
    <input {...props} className="w-full mt-1 p-2 border rounded-md" />
    {error && <p className="text-red-500 text-xs">{error.message}</p>}
  </div>
);

export default Profile;
