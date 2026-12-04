import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function LoginPage({
  userName,
  setUserName,
  pass,
  setPass,
  login,
  loginLoading,
  onBack,
}) {
  return (
    <div className="max-w-sm mx-auto mt-10 bg-white rounded-3xl p-6 shadow-xl">
      <button
        onClick={onBack}
        className="text-sm font-bold flex items-center gap-1 mb-4"
      >
        <FontAwesomeIcon icon={faArrowLeft} /> Back to Home
      </button>
      <div className="w-12 h-12 bg-[#141010] rounded-full flex items-center justify-center text-[#F5D67B] mx-auto">
        <FontAwesomeIcon icon={faLock} />
      </div>
      <h3 className="font-heading text-2xl font-bold text-center mt-3">
        Admin Login
      </h3>
      <p className="text-center text-xs text-gray-400">
        Sirf Divya Makeover owner ke liye
      </p>
      <input
        type="text"
        placeholder="Username - divya"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        className="w-full mt-4 p-3.5 bg-[#FAF6F0] border rounded-xl outline-none"
      />
      <input
        type="password"
        placeholder="Password - divya123"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && login()}
        className="w-full mt-3 p-3.5 bg-[#FAF6F0] border rounded-xl outline-none"
      />
      <button
        onClick={login}
        disabled={loginLoading}
        className="w-full bg-[#141010] text-[#F5D67B] py-3.5 rounded-xl font-bold mt-3 disabled:opacity-60"
      >
        {loginLoading ? "Checking..." : "Login →"}
      </button>
      <p className="text-center text-[11px] text-gray-400 mt-2">
        Token 24 ghante ke liye valid rahega
      </p>
    </div>
  );
}
