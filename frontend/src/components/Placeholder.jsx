const Placeholder = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
      <h2 className="text-2xl font-semibold text-gray-700">{title}</h2>
      <p className="mt-2 text-gray-500">This page is under construction (Phase 2).</p>
    </div>
  );
};

export default Placeholder;
