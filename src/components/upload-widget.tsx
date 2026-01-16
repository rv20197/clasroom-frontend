import { useEffect, useRef, useState } from 'react'
import { UploadWidgetProps, UploadWidgetValue } from "@/types";
import { UploadCloud, X } from "lucide-react";
import { CLOUDINARY_CONFIG } from "@/constants";

const UploadWidget = ({ onChange, value = null, disabled = false }: UploadWidgetProps) => {
    const widgetRef = useRef<CloudinaryWidget | null>(null);
    const [preview, setPreview] = useState<UploadWidgetValue | null>(value);

    // Sync internal preview state with external value prop
    useEffect(() => {
        setPreview(value);
    }, [value]);

    const handleUploadSuccess = (result: CloudinaryUploadWidgetResults) => {
        const payload: UploadWidgetValue = {
            url: result.info.secure_url,
            publicId: result.info.public_id,
        };
        setPreview(payload);
        onChange?.(payload);
    };

    const initializeWidget = () => {
        if (!window.cloudinary || widgetRef.current) return false;

        widgetRef.current = window.cloudinary.createUploadWidget(
            {
                ...CLOUDINARY_CONFIG,
                multiple: false,
            },
            (error, result) => {
                if (!error && result.event === 'success') {
                    handleUploadSuccess(result);
                }
            }
        );
        return true;
    };

    useEffect(() => {
        if (typeof window === "undefined") return;

        // Try to initialize immediately
        if (initializeWidget()) return;

        // If cloudinary is not loaded yet, retry every 500ms
        const intervalId = setInterval(() => {
            if (initializeWidget()) {
                clearInterval(intervalId);
            }
        }, 500);

        return () => clearInterval(intervalId);
    }, []);

    const openWidget = () => {
        if (!disabled) {
            widgetRef.current?.open();
        }
    };

    const removeImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setPreview(null);
        onChange?.(null);
    };

    return (
        <div className="space-y-2">
            {preview ? (
                <div className="relative group w-fit">
                    <div className="upload-preview overflow-hidden rounded-lg border">
                        <img 
                            src={preview.url} 
                            alt="Uploaded File" 
                            className="h-40 w-40 object-cover"
                        />
                    </div>
                    {!disabled && (
                        <button
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            type="button"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
            ) : (
                <div
                    className={`upload-dropzone flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 transition-colors cursor-pointer hover:bg-muted/50 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={openWidget}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            openWidget();
                        }
                    }}
                >
                    <div className="upload-prompt flex flex-col items-center text-center space-y-2">
                        <UploadCloud className="h-10 w-10 text-muted-foreground" />
                        <div className="text-sm">
                            <p className="font-medium">Click to upload photo</p>
                            <p className="text-muted-foreground text-xs">
                                PNG, JPG, WEBP up to 5MB
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadWidget;
