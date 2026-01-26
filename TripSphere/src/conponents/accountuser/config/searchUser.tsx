/* eslint-disable react-hooks/exhaustive-deps */
import { useCallback, useState } from "react";
import { Search, User2 } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { searchUsers } from "../../../features/User/UserAPI";
import { debounce } from "../../../config/debauns";

export default function SearchUser() {
  const dispatch = useAppDispatch();
  const  searchResults = useAppSelector((s) => s.userS.usersFound );
   const { error} = useAppSelector((s) => s.userS);
    const { loading} = useAppSelector((s) => s.userS);
  const [query, setQuery] = useState("");

  
  const debouncedSearch = useCallback(
    debounce((value: string) => {
      if (value.trim().length > 0) {
        dispatch(searchUsers(value));
      }
    }, 2000),
    []
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-10">
      <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Search Users (Admin)
        </h2>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input
              value={query}
              onChange={handleChange}
              placeholder="search username..."
              className="w-full p-3 pl-10 rounded-xl bg-slate-800/50 border border-white/10 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>
        </div>

        {loading && <p className="text-cyan-400">Searching...</p>}
        {error && <p className="text-red-400">{error}</p>}

        {!query && (
          <div className="mt-8 text-center text-slate-400">
            <User2 className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p className="text-lg">Start typing to search users…</p>
          </div>
        )}

        {query && searchResults.length === 0 && !loading && (
          <p className="text-slate-400 mt-4">No users found.</p>
        )}

        <div className="space-y-3 mt-4">
          {searchResults.map((u) => (
            <div
              key={u._id}
              className="bg-slate-800/70 p-3 rounded-xl border border-white/10 flex justify-between hover:bg-slate-700/60 transition"
            >
              <span>{u.username}</span>
              <span className="text-slate-400">{u.email}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
