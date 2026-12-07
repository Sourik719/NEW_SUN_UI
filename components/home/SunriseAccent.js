import { FaSun } from "react-icons/fa6";

const SunriseAccent = () => (
    <span className="relative inline-grid h-8 w-8 shrink-0 place-items-center align-middle" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-orange-300/70 blur-xl animate-sun-glow motion-reduce:animate-none" />
        <span className="relative grid h-7 w-7 place-items-center rounded-full border border-white/70 bg-orange-500 text-white shadow-sm">
            <FaSun className="text-sm animate-sun-turn motion-reduce:animate-none" />
        </span>
    </span>
);

export default SunriseAccent;
