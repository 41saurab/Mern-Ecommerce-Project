import { useState } from "react";
import { useController } from "react-hook-form";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { CKEditor, useCKEditorCloud } from "@ckeditor/ckeditor5-react";

export const CKEditorDemo = ({ control, name, errorMsg = null, placeholder }) => {
    const {
        field: { onChange, value },
    } = useController({
        name: name,
        control: control,
    });
    const cloud = useCKEditorCloud({
        version: "44.1.0",
        premium: true,
    });

    if (cloud.status === "error") {
        return <div>Error!</div>;
    }

    if (cloud.status === "loading") {
        return <div>Loading...</div>;
    }

    const { ClassicEditor, Essentials, Paragraph, Bold, Italic } = cloud.CKEditor;
    const { FormatPainter } = cloud.CKEditorPremiumFeatures;

    return (
        <>
            <CKEditor
                editor={ClassicEditor}
                config={{
                    licenseKey: import.meta.env.VITE_CKEDITOR_LICENSE_KEY,
                    plugins: [Essentials, Paragraph, Bold, Italic, FormatPainter],
                    toolbar: ["undo", "redo", "|", "bold", "italic", "|", "formatPainter"],
                    initialData: null,
                }}
                onChange={(event, editor) => {
                    onChange(editor.getData());
                }}
            />
            <span className="text-red-600">{errorMsg}</span>
        </>
    );
};

export const InputLabelComponent = ({ htmlFor, label }) => {
    return (
        <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
        </label>
    );
};

export const TextInputComponent = ({ readOnly = false, control, type = "text", name, placeholder = "Enter your text...", errorMsg = null }) => {
    const { field } = useController({
        control: control,
        name: name,
    });

    return (
        <>
            <input
                type={type}
                id={name}
                readOnly={readOnly}
                {...field}
                className="mt-1 w-full rounded-md border-gray-200 bg-white text-sm text-gray-700 shadow-sm"
                placeholder={placeholder}
            />
            <span className="text-red-600">{errorMsg}</span>
        </>
    );
};

export const SelectOptionComponent = ({ defaultValue = null, name, control, options, errorMsg = null }) => {
    const { field } = useController({
        control: control,
        name: name,
        defaultValue: defaultValue,
    });
    return (
        <>
            <select id={name} {...field} className="mt-1 w-full rounded-md border-gray-200 bg-white text-sm text-gray-700 shadow-sm">
                {options.map((row, index) => (
                    <option key={index} value={row.value}>
                        {row.label}
                    </option>
                ))}
            </select>
            <span className="text-red-600">{errorMsg}</span>
        </>
    );
};

export const RadioInputComponent = ({ control, name, options, errorMsg = null }) => {
    const { field } = useController({
        name: name,
        control: control,
    });
    return (
        <>
            {options &&
                options.map((radioOptions, index) => (
                    <div key={index} className="flex items-center mr-4">
                        <input
                            {...field}
                            id={name + "-" + radioOptions.value}
                            type="radio"
                            value={radioOptions.value}
                            className="mr-2 w-4 h-4 text-gray-600 bg-gray-100 border-gray-300 focus:ring-gray-500 dark:focus:ring-gray-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                        />
                        <InputLabelComponent htmlFor={name + "-" + radioOptions.value} label={radioOptions.label} />
                    </div>
                ))}
            <span className="text-red-600">{errorMsg}</span>
        </>
    );
};

export const TextAreaComponent = ({ control, name, errorMsg = null, placeholder }) => {
    const { field } = useController({
        name: name,
        control: control,
    });
    return (
        <>
            <textarea
                {...field}
                id={name}
                placeholder={placeholder}
                className="mt-1 w-full rounded-md border-gray-200 bg-white text-sm text-gray-700 shadow-sm"
                rows={5}
                style={{ resize: "none" }}
            ></textarea>
            <span className="text-red-600">{errorMsg}</span>
        </>
    );
};

export const ImageUploadComponent = ({ setImage, name = "image", thumb = null, errorMsg = null }) => {
    return (
        <div className="flex gap-3">
            <div className={`${thumb ? "w-3/4" : "w-full"}`}>
                <input
                    onChange={(e) => {
                        setImage(e.target.files[0]);
                    }}
                    name={name}
                    className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                    id={name}
                    type="file"
                />
            </div>
            {thumb ? (
                <div className="w-1/4">
                    <img src={typeof thumb === "string" ? thumb : URL.createObjectURL(thumb)} alt="" />
                </div>
            ) : (
                <></>
            )}
            <span className="text-red-600">{errorMsg}</span>
        </div>
    );
};

export const ShowPasswordComponent = ({ placeholder = "Enter your password...", control, name, errorMsg = null, showPasswordField = false }) => {
    const [showPassword, setShowPassword] = useState(false);

    const { field } = useController({
        name: name,
        control: control,
    });
    return (
        <>
            <div className="flex">
                {showPasswordField ? (
                    <span
                        onClick={(e) => {
                            setShowPassword(!showPassword);
                        }}
                        className="cursor-pointer inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600"
                    >
                        {showPassword ? <IoEye /> : <IoEyeOff />}
                    </span>
                ) : (
                    <></>
                )}
                <input
                    {...field}
                    type={showPassword ? "text" : "password"}
                    id={name}
                    placeholder={placeholder}
                    autoComplete="false"
                    className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 focus:ring-gray-500 focus:border-gray-500 block flex-1 min-w-0 w-full text-sm p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-gray-500 dark:focus:border-gray-500"
                />
            </div>
            <span className="text-red-600">{errorMsg}</span>
        </>
    );
};
