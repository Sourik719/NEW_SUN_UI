import { notificationActions } from "@/store/notification-slice";
import Image from "next/image";
import { useState } from "react";
import { useDispatch } from "react-redux";
const ImageField = ({ actionCreator }) => {
    const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
    const dispatch = useDispatch()
    const imageChangeHandler = e => {
        if (!e.target.files.length) return
        const file = e.target.files[0]
        const url = URL.createObjectURL(file)
        if (file) {
            const maxSizeKB = 5000;
            const maxSizeBytes = maxSizeKB * 1024;
            if (file.size > maxSizeBytes) {
                dispatch(notificationActions.setNotification(
                    { type: "error", message: "This image is too large. Please upload an image under 5 MB." }
                ));
                e.target.value = "";
                return;

            }
            if (!file.type.startsWith("image/")) {
                dispatch(notificationActions.setNotification({ type: "error", message: "Please choose an image file." }));
                e.target.value = "";
                return;
            }
        }
        actionCreator(file)
        setImagePreviewUrl(url)
    }

    return (<div className="m-2 flex flex-col items-center p-3">
        <label htmlFor="registration-profile-photo" className="mb-2 text-sm font-bold text-slate-700">Profile photo <span className="font-normal text-slate-500">(optional)</span></label>
        <div className="group bg-white relative flex justify-center items-end w-40 h-40 rounded-full overflow-hidden">
            <Image
                src={imagePreviewUrl || "/blank.png"}
                alt="Profile photo preview"
                width={100}
                height={100}
                className="w-full h-full"
                unoptimized
            />
            <span className="bg-slate-950/80 absolute text-xs text-white opacity-100 group-hover:bg-orange-700 transition-all duration-100 px-2 py-1 mb-3 rounded-md pointer-events-none">
                {imagePreviewUrl ? "Change photo" : "Choose photo"}
            </span>
            <input
                id="registration-profile-photo"
                type="file"
                accept="image/*"
                onChange={imageChangeHandler}
                aria-label="Choose an optional profile photo"
                className="absolute opacity-0 z-10 w-full h-full cursor-pointer rounded-full"
            />
        </div>
        <p className="mt-2 text-center text-xs text-slate-500">Select an image up to 5 MB. You can add or change it later from your profile.</p>
    </div>)
}

export default ImageField
