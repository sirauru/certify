import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./FormField.css";

function FormField({
    id,
    name,
    label,
    type = "text",
    value,
    error,
    hint,
    describedBy,
    onChange,
    onBlur,
    children,
    ...inputProps
}) {
    const [isVisible, setIsVisible] = useState(false);
    const isPassword = type === "password";
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    const ids = [error ? errorId : "", hint ? hintId : "", describedBy || ""].filter(Boolean).join(" ");

    return (
        <div className="form-field">
            <label className="form-label" htmlFor={id}>{label}</label>
            <div className={isPassword ? "field-control field-control--password" : "field-control"}>
                <input
                    id={id}
                    name={name}
                    type={isPassword && isVisible ? "text" : type}
                    className={error ? "form-control form-control--invalid" : "form-control"}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={ids || undefined}
                    {...inputProps}
                />
                {isPassword && (
                    <button
                        type="button"
                        className="field-toggle"
                        onClick={() => setIsVisible((previous) => !previous)}
                        aria-pressed={isVisible}
                        aria-label={isVisible ? "Hide password" : "Show password"}
                    >
                        {isVisible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                    </button>
                )}
            </div>
            {hint && <p id={hintId} className="field-hint">{hint}</p>}
            <p id={errorId} className="field-error" aria-live="polite">{error}</p>
            {children}
        </div>
    );
}

export default FormField;