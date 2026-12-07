import { useAsync } from "@/hooks/use-async";
import { useHttp } from "@/hooks/use-http";
import { notificationActions } from "@/store/notification-slice";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { FaCamera, FaTrashCan, FaUpload, FaXmark } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import blank from "../../public/blank.png";

const ProfileImage = ({ label, value, id, editAble }) => {
    const [uploadState, setUploadState] = useState(false);

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewURL, setPreviewURL] = useState(value ? value : null);
    const [isEditing, setIsEditing] = useState(false);
    const fileInputRef = useRef(null);
    const [httpRequest, isLoading] = useHttp();
    const { catchAsync } = useAsync();
    const router = useRouter();
    const dispatch = useDispatch();

    useEffect(() => {
        setPreviewURL(value || null);
    }, [value]);

    useEffect(() => {
        return () => {
            if (previewURL?.startsWith("blob:")) URL.revokeObjectURL(previewURL);
        };
    }, [previewURL]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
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
                dispatch(notificationActions.setNotification(
                    { type: "error", message: "Please choose an image file." }
                ));
                e.target.value = "";
                return;
            }
            setSelectedFile(file);
            setPreviewURL(URL.createObjectURL(file));
            setIsEditing(true);
        }
    };

    const handleUpdate = catchAsync(async () => {
        if (selectedFile) {
            const updateData = new FormData();
            updateData.append("image", selectedFile);
            const responseData = await httpRequest(`/members/${id}/image`, 'PUT', updateData, true);
            if (responseData) {
                const imageUrl = responseData.data?.member?.image?.url || responseData.data?.image?.url;
                if (imageUrl) setPreviewURL(imageUrl);
                setSelectedFile(null);
                setIsEditing(false);
                if (fileInputRef.current) fileInputRef.current.value = "";
                dispatch(notificationActions.setNotification({
                    message: responseData.message
                }));
                router.reload();
            }
        }
    });
    const handleDeleteImage = catchAsync(async () => {
        // The API treats an image update with no `image` field as a delete.
        const updateData = new FormData();
        const responseData = await httpRequest(`/members/${id}/image`, 'PUT', updateData, true);
        if (responseData) {
            const imageUrl = responseData.data?.member?.image?.url || responseData.data?.image?.url;
            setPreviewURL(imageUrl || null);
            setSelectedFile(null);
            setIsEditing(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
            dispatch(notificationActions.setNotification({
                message: responseData.message
            }));
            router.reload();
        }
    });


    const handleCancelEdit = () => {
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        setPreviewURL(value);
        setIsEditing(false);
    };

    const handleMouseEnter = () => {
        setUploadState(true);
    };

    const handleMouseLeave = () => {
        setUploadState(false);
    };


    return (
        <div className="shrink-0">
            {label && <label className="block text-gray-700 text-sm font-bold mb-2">{label}</label>}
            <div className="relative group h-36 w-36 overflow-hidden rounded-full border-4 border-white/80 shadow-xl ring-1 ring-black/10 transition-all duration-200 hover:border-orange-200 sm:h-40 sm:w-40" onMouseEnter={editAble ? handleMouseEnter : null} onMouseLeave={handleMouseLeave}>
                {(uploadState || isEditing) && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 text-white backdrop-blur-[2px] transition-opacity duration-200">
                        {!isEditing ? (
                            <div className="flex w-full max-w-32 flex-col items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">Profile photo</span>
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-3 text-xs font-bold text-white shadow-md transition hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
                                    disabled={isLoading}
                                >
                                    <FaCamera aria-hidden="true" />
                                    <span>Change</span>
                                </button>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                    id={`image-upload-${id}`}
                                    aria-label="Choose a profile image"
                                    ref={fileInputRef}
                                />
                                {previewURL && (
                                    <button
                                        type="button"
                                        onClick={handleDeleteImage}
                                        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-bold text-white transition hover:border-red-200/60 hover:bg-red-500/20 focus:outline-none focus:ring-2 focus:ring-white disabled:cursor-not-allowed disabled:opacity-60"
                                        disabled={isLoading}
                                        aria-label="Delete profile photo"
                                    >
                                        <FaTrashCan aria-hidden="true" />
                                        <span>Delete</span>
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="flex w-full max-w-32 flex-col items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">Photo selected</span>
                                {selectedFile && <p className="w-full truncate text-center text-[11px] text-white/90" title={selectedFile.name}>{selectedFile.name}</p>}
                                <button
                                    type="button"
                                    onClick={handleUpdate}
                                    className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-3 text-xs font-bold text-white shadow-md transition hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
                                    disabled={isLoading || !selectedFile}
                                    aria-label={isLoading ? 'Uploading profile photo' : 'Upload selected profile photo'}
                                >
                                    <FaUpload aria-hidden="true" />
                                    <span>{isLoading ? 'Uploading…' : 'Upload'}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-bold text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white disabled:cursor-not-allowed disabled:opacity-60"
                                    disabled={isLoading}
                                >
                                    <FaXmark aria-hidden="true" />
                                    <span>Cancel</span>
                                </button>
                            </div>
                        )}
                    </div>
                )}
                {previewURL?.startsWith("blob:") ? (
                    <img
                        src={previewURL}
                        alt="Selected profile preview"
                        className="h-full w-full object-cover"
                    />
                ) : previewURL ? (
                    <Image
                        src={previewURL}
                        alt="Profile Preview"
                        className="w-full h-full object-cover transition-opacity duration-300"
                        width={160}
                        height={160}
                        style={{ objectFit: 'cover' }}
                        priority
                        unoptimized
                    />
                ) : (
                    <Image
                        src={blank}
                        alt="Default Profile"
                        className="h-full w-full bg-slate-100 object-cover"
                        width={160}
                        height={160}
                        priority
                    />
                )}
                {editAble && !uploadState && !isEditing && (
                    <button
                        type="button"
                        onClick={() => setUploadState(true)}
                        className="absolute bottom-1 right-1 z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-orange-600 text-white shadow-lg transition hover:scale-105 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                        aria-label="Change or delete profile photo"
                    >
                        <FaCamera aria-hidden="true" />
                    </button>
                )}
                {isLoading && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-full">
                        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-white-500"></div>
                    </div>
                )}
            </div>
        </div >
    );
};

export default ProfileImage;
