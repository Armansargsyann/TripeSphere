
import ChangePassword from "./config/ChangePassword";
import ChangeUsername from "./config/changeUsername";

export default function UserAccountDesign() {
  const user = {
    username: "Arman",
    avatar: "/default-avatar.png",
    role: "admin",
  };

  const fakePosts = [
    { id: 1, text: "My first trip to Paris was amazing! ✈️" },
    { id: 2, text: "Yerevan nights are unbelievable 🔥" },
  ];

  const fakeSearchResults = [
    { id: 10, username: "john_doe", email: "john@mail.com" },
    { id: 11, username: "marina88", email: "marina@gmail.com" },
  ];

  return (
    <div
      className="
      min-h-screen 
      bg-gradient-to-br 
      from-[#031625] 
      via-[#042033] 
      to-[#05263D]
      text-white
      px-4 py-10
    "
    >
      <h1 className="text-4xl font-extrabold mb-10">
        {user.username}'s Account
      </h1>

      <div className="flex items-center gap-6 mb-14">
        <img
          src={user.avatar}
          className="
            w-28 h-28 rounded-full object-cover border-4 
            border-white/20 shadow-[0_0_25px_rgba(0,255,255,0.4)]
          "
        />

        <div className="space-y-3">
          <p className="text-lg text-slate-300">Change your profile image:</p>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-800/60 border border-white/10">
              Upload File
            </div>
            <button className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-900 font-semibold shadow-lg hover:scale-105 transition">
              Save Avatar
            </button>
          </div>
        </div>
      </div>

   <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">

  <div className="
      rounded-2xl 
      bg-slate-900/60 
      border border-white/10 
      backdrop-blur-xl 
      shadow-xl 
      p-6
    ">
    <ChangePassword />
  </div>

  <div className="
      rounded-2xl 
      bg-slate-900/60 
      border border-white/10 
      backdrop-blur-xl 
      shadow-xl 
      p-6
    ">
    <ChangeUsername />
  </div>

</div>

      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-4">Your Posts</h2>

        <textarea
          placeholder="Write something..."
          className="w-full p-3 rounded-xl bg-slate-800 border border-white/10"
        />

        <button className="px-6 py-2 rounded-xl bg-emerald-500 mt-3 shadow-emerald-500/40 shadow-lg hover:scale-105 transition">
          Add Post
        </button>

        <div className="mt-6 space-y-3">
          {fakePosts.map((p) => (
            <div
              key={p.id}
              className="bg-slate-900/60 p-4 rounded-xl border border-white/10 backdrop-blur-xl flex justify-between items-center"
            >
              <p>{p.text}</p>
              <button className="text-red-400 font-semibold hover:text-red-300 transition">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ADMIN SEARCH */}
      {user.role === "admin" && (
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-xl">
          <h2 className="text-2xl font-bold mb-4">Search Accounts</h2>

          <div className="flex gap-4">
            <input
              placeholder="Search username..."
              className="flex-1 p-3 rounded-xl bg-slate-800 border border-white/10"
            />

            <button className="px-6 py-2 rounded-xl bg-cyan-500 font-semibold shadow-lg hover:scale-105 transition">
              Search
            </button>
          </div>

          <div className="mt-5 space-y-2">
            {fakeSearchResults.map((u) => (
              <div
                key={u.id}
                className="bg-slate-800 p-3 rounded-xl border border-white/10 flex justify-between"
              >
                <span>{u.username}</span>
                <span className="text-slate-400">{u.email}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
