
export default function Test() {
  return (
    <div className="relative flex justify-center items-center bg-primary-500 p-10 animate-heartbeat">
      <div className="relative z-10">
        <h1 className="text-white text-3xl">Heartbeat Effect Section</h1>
        <p className="text-white">This section has a smooth, slow heartbeat effect with a ripple in the center.</p>
      </div>
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="absolute w-20 h-20 bg-white rounded-full opacity-50"></div>
      </div>
    </div>
  );
}