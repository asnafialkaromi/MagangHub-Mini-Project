import gridIcon from "../assets/gridIcon.svg";
import listIcon from "../assets/listIcon.svg";

interface ProductBarProps {
  isGrid?: boolean;
  onClick?: () => void;
}

export default function ProductBar({ isGrid, onClick }: ProductBarProps) {
  return (
    <div className="flex flex-row justify-between items-center py-2 px-8 bg-white rounded-full border shadow-sm">
      <p className="text-2xl font-bold text-gray-900">Product</p>
      <div className="flex">
        {isGrid ? (
          <button
            className="
            p-2 rounded-full border 
            hover:bg-gray-100 active:scale-95 transition
          "
            onClick={onClick}
          >
            <img src={gridIcon} alt="Grid view" className="w-5 h-5" />
          </button>
        ) : (
          <button
            className="
            p-2 rounded-full border 
            hover:bg-gray-100 active:scale-95 transition
          "
            onClick={onClick}
          >
            <img src={listIcon} alt="List view" className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
